from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import json


# --------------------------------------------------
# APP
# --------------------------------------------------

app = FastAPI(
    title="Raitha Mitra API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# MODELS
# --------------------------------------------------

class ChatRequest(BaseModel):
    question: str
    language: str = 'en'


class StreamChatRequest(BaseModel):
    question: str
    language: str = 'en'


class PlannerRequest(BaseModel):
    district: str
    total_land: float
    cultivated_land: float
    free_land: float
    current_crops: str
    irrigation: str
    water_source: str
    soil_type: str
    capital_available: float
    existing_livestock: str
    existing_infrastructure: List[str]
    language: str = 'en'


class GradingResult(BaseModel):
    source: str
    relevant: bool


class ChatResponse(BaseModel):
    generation: str
    retrieved_sources: List[str]
    routing_decision: str
    grading_results: List[GradingResult]


# --------------------------------------------------
# IMPORT GRAPH (lazy to avoid slow startup logs)
# --------------------------------------------------

from src.workflow.graph import graph
from src.models.model import generation_llm
from langchain_core.messages import HumanMessage


# --------------------------------------------------
# ENDPOINTS
# --------------------------------------------------

@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    # --------------------------------
    # Build question with language
    # --------------------------------

    question = request.question

    # Strong language instruction for generation
    if request.language == 'kn':
        language_block = """CRITICAL LANGUAGE INSTRUCTION: You MUST respond ENTIRELY in Kannada (ಕನ್ನಡ) language.
Every single word of your response — including scheme names, benefits, eligibility, application steps, and alternative schemes — must be in Kannada.
Do NOT mix English and Kannada. Do NOT use English for any part of the response."""
    else:
        language_block = """LANGUAGE INSTRUCTION: Respond ENTIRELY in English.
Every part of your response — scheme names, benefits, eligibility, application steps, and alternative schemes — must be in English only.
Do NOT use any other language."""

    question = language_block + '\n\n' + question

    # --------------------------------
    # Stream graph to capture
    # intermediate node outputs
    # --------------------------------

    node_outputs = {}

    for output in graph.stream(
        {"question": question}
    ):
        for key, value in output.items():
            node_outputs[key] = value

    # --------------------------------
    # Routing Decision
    # --------------------------------

    if "web_search" in node_outputs:
        routing_decision = "websearch"
    else:
        routing_decision = "vectorstore"

    # --------------------------------
    # Generation
    # --------------------------------

    generation = node_outputs.get(
        "generate", {}
    ).get("generation", "")

    # --------------------------------
    # Retrieved Sources
    # (after grading = actually used)
    # --------------------------------

    retrieved_sources = []

    if "grade_documents" in node_outputs:

        graded_docs = node_outputs[
            "grade_documents"
        ].get("documents", [])

        for doc in graded_docs:

            source = doc.metadata.get(
                "source", "unknown"
            )

            if source not in retrieved_sources:
                retrieved_sources.append(source)

    elif "retrieve" in node_outputs:

        retrieved_sources = node_outputs[
            "retrieve"
        ].get("retrieved_sources", [])

    # --------------------------------
    # Grading Results
    # --------------------------------

    grading_results = []

    if (
        "retrieve" in node_outputs
        and "grade_documents" in node_outputs
    ):

        retrieve_docs = node_outputs[
            "retrieve"
        ].get("documents", [])

        all_sources = []

        for doc in retrieve_docs:

            source = doc.metadata.get(
                "source", "unknown"
            )

            if source not in all_sources:
                all_sources.append(source)

        graded_docs = node_outputs[
            "grade_documents"
        ].get("documents", [])

        relevant_sources = set()

        for doc in graded_docs:

            source = doc.metadata.get(
                "source", "unknown"
            )

            relevant_sources.add(source)

        for source in all_sources:

            grading_results.append(
                GradingResult(
                    source=source,
                    relevant=source in relevant_sources
                )
            )

    # --------------------------------
    # Response
    # --------------------------------

    return ChatResponse(
        generation=generation,
        retrieved_sources=retrieved_sources,
        routing_decision=routing_decision,
        grading_results=grading_results
    )


# --------------------------------------------------
# STREAMING ENDPOINT
# --------------------------------------------------

@app.post('/chat/stream')
async def chat_stream(request: StreamChatRequest):
    def event_generator():
        question = request.question

        # Strong language instruction for generation
        if request.language == 'kn':
            language_block = """
CRITICAL LANGUAGE INSTRUCTION: You MUST respond ENTIRELY in Kannada (ಕನ್ನಡ) language.
Every single word of your response — including scheme names, benefits, eligibility, application steps, and alternative schemes — must be in Kannada.
Do NOT mix English and Kannada. Do NOT use English for any part of the response.
"""
        else:
            language_block = """
LANGUAGE INSTRUCTION: Respond ENTIRELY in English.
Every part of your response — scheme names, benefits, eligibility, application steps, and alternative schemes — must be in English only.
Do NOT use any other language.
"""

        question = language_block.strip() + '\n\n' + question

        # Step 1: Routing started
        yield f'data: {json.dumps({"type": "step", "step": "routing", "status": "running", "detail": "Analyzing query..."})}\n\n'

        node_outputs = {}
        for output in graph.stream({"question": question}):
            for key, value in output.items():
                node_outputs[key] = value

                if key == 'retrieve':
                    # Routing done (went to vectorstore)
                    docs = value.get('documents', [])
                    yield f'data: {json.dumps({"type": "step", "step": "routing", "status": "done", "detail": "Routed to ChromaDB Knowledge Base", "decision": "vectorstore"})}\n\n'
                    yield f'data: {json.dumps({"type": "step", "step": "retrieval", "status": "done", "detail": f"Retrieved {len(docs)} documents", "count": len(docs)})}\n\n'

                elif key == 'web_search':
                    docs = value.get('documents', [])
                    yield f'data: {json.dumps({"type": "step", "step": "routing", "status": "done", "detail": "Routed to Tavily Web Search", "decision": "websearch"})}\n\n'
                    yield f'data: {json.dumps({"type": "step", "step": "websearch", "status": "done", "detail": f"Found {len(docs)} web results", "count": len(docs)})}\n\n'

                elif key == 'grade_documents':
                    # Build grading results
                    graded_docs = value.get('documents', [])
                    # Compare with retrieve output
                    retrieve_docs = node_outputs.get('retrieve', {}).get('documents', [])
                    all_sources = []
                    for doc in retrieve_docs:
                        s = doc.metadata.get('source', 'unknown')
                        if s not in all_sources:
                            all_sources.append(s)
                    relevant_sources = set()
                    for doc in graded_docs:
                        relevant_sources.add(doc.metadata.get('source', 'unknown'))

                    grading_results = []
                    for s in all_sources:
                        grading_results.append({'source': s, 'relevant': s in relevant_sources})

                    relevant_count = len(relevant_sources)
                    filtered_count = len(all_sources) - relevant_count
                    yield f'data: {json.dumps({"type": "step", "step": "grading", "status": "done", "detail": f"{relevant_count} relevant, {filtered_count} filtered", "results": grading_results})}\n\n'

                elif key == 'generate':
                    yield f'data: {json.dumps({"type": "step", "step": "generation", "status": "done", "detail": "Recommendation generated"})}\n\n'

        # Build final result
        routing_decision = 'websearch' if 'web_search' in node_outputs else 'vectorstore'
        generation = node_outputs.get('generate', {}).get('generation', '')

        retrieved_sources = []
        document_snippets = []
        grading_results_final = []

        if 'grade_documents' in node_outputs:
            graded = node_outputs['grade_documents'].get('documents', [])
            for doc in graded:
                s = doc.metadata.get('source', 'unknown')
                if s not in retrieved_sources:
                    retrieved_sources.append(s)
        elif 'retrieve' in node_outputs:
            retrieved_sources = node_outputs['retrieve'].get('retrieved_sources', [])

        # Build document snippets
        if 'retrieve' in node_outputs:
            all_retrieve_docs = node_outputs['retrieve'].get('documents', [])
            relevant_set = set()
            if 'grade_documents' in node_outputs:
                for doc in node_outputs['grade_documents'].get('documents', []):
                    relevant_set.add(doc.metadata.get('source', 'unknown'))

            seen = set()
            for doc in all_retrieve_docs:
                s = doc.metadata.get('source', 'unknown')
                if s not in seen:
                    seen.add(s)
                    snippet = doc.page_content[:150] + '...' if len(doc.page_content) > 150 else doc.page_content
                    document_snippets.append({
                        'source': s,
                        'snippet': snippet,
                        'relevant': s in relevant_set if relevant_set else True
                    })
                    grading_results_final.append({'source': s, 'relevant': s in relevant_set if relevant_set else True})

        result = {
            'type': 'result',
            'generation': generation,
            'retrieved_sources': retrieved_sources,
            'routing_decision': routing_decision,
            'grading_results': grading_results_final,
            'document_snippets': document_snippets
        }
        yield f'data: {json.dumps(result)}\n\n'

    return StreamingResponse(event_generator(), media_type='text/event-stream')


# --------------------------------------------------
# INCOME PLANNER ENDPOINT
# --------------------------------------------------

@app.post('/income-planner')
async def income_planner(request: PlannerRequest):
    language_instruction = ''
    if request.language == 'kn':
        language_instruction = 'IMPORTANT: Respond entirely in Kannada language (ಕನ್ನಡ). All text fields must be in Kannada.\n\n'

    prompt = f"""{language_instruction}You are an expert agricultural financial advisor for Indian farmers. Based on the following farmer profile, recommend 5-8 secondary income sources ranked by suitability.

Farmer Profile:
- District: {request.district}
- Total Land: {request.total_land} acres
- Cultivated Land: {request.cultivated_land} acres
- Free/Available Land: {request.free_land} acres
- Current Crops: {request.current_crops}
- Irrigation: {request.irrigation}
- Water Source: {request.water_source}
- Soil Type: {request.soil_type}
- Capital Available: ₹{request.capital_available}
- Existing Livestock: {request.existing_livestock}
- Existing Infrastructure: {', '.join(request.existing_infrastructure)}

Return ONLY valid JSON (no markdown, no code fences) in this exact structure:
{{
  "recommendations": [
    {{
      "rank": 1,
      "name": "...",
      "suitability_score": 92,
      "why_it_matches": "...",
      "initial_investment": "...",
      "monthly_income": "...",
      "annual_income": "...",
      "required_resources": ["..."],
      "risk_level": "Low/Medium/High",
      "time_to_profit": "...",
      "government_schemes": ["..."]
    }}
  ],
  "summary": {{
    "best_recommendation": "...",
    "lowest_risk": "...",
    "lowest_investment": "...",
    "fastest_return": "..."
  }}
}}
"""

    try:
        response = generation_llm.invoke([HumanMessage(content=prompt)])
        content = response.content.strip()

        # Strip markdown code fences if present
        if content.startswith('```'):
            lines = content.split('\n')
            # Remove first and last lines (code fences)
            lines = lines[1:]
            if lines and lines[-1].strip() == '```':
                lines = lines[:-1]
            content = '\n'.join(lines)

        result = json.loads(content)
        return result

    except Exception as e:
        return {
            "recommendations": [],
            "summary": {
                "best_recommendation": "Unable to generate recommendations",
                "lowest_risk": "N/A",
                "lowest_investment": "N/A",
                "fastest_return": "N/A"
            },
            "error": str(e)
        }


@app.get("/health")
def health():
    return {"status": "ok"}
