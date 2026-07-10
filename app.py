import streamlit as st

from src.workflow.graph import graph

# --------------------------------------------------
# PAGE CONFIG
# --------------------------------------------------

st.set_page_config(
    page_title="Raitha Mitra",
    page_icon="🌾",
    layout="wide"
)

# --------------------------------------------------
# CUSTOM CSS
# --------------------------------------------------

st.markdown("""
<style>

.main-title {
    font-size: 42px;
    font-weight: 700;
    color: #2E7D32;
}

.sub-title {
    font-size: 18px;
    color: #666666;
    margin-bottom: 20px;
}

.response-card {
    background-color: #F8FFF8;
    border-left: 6px solid #2E7D32;
    padding: 20px;
    border-radius: 12px;
}

</style>
""", unsafe_allow_html=True)

# --------------------------------------------------
# SESSION STATE
# --------------------------------------------------

if "messages" not in st.session_state:
    st.session_state.messages = []

# --------------------------------------------------
# HEADER
# --------------------------------------------------

st.markdown(
    '<div class="main-title">🌾 Raitha Mitra</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="sub-title">Agentic RAG System for Agricultural Scheme Recommendation</div>',
    unsafe_allow_html=True
)

# --------------------------------------------------
# SIDEBAR
# --------------------------------------------------

with st.sidebar:

    st.header("👨‍🌾 Farmer Profile")

    land_size = st.number_input(
        "Land Size (Acres)",
        min_value=0.0,
        value=2.0
    )

    category = st.selectbox(
        "Category",
        [
            "General",
            "SC",
            "ST",
            "OBC",
            "Minority"
        ]
    )

    crop = st.text_input(
        "Primary Crop",
        placeholder="Example: Paddy"
    )

    district = st.text_input(
        "District",
        placeholder="Example: Mandya"
    )

    st.divider()

    st.subheader("💡 Demo Questions")

    st.markdown("""
- I want to dig a borewell

- I am an SC farmer and need irrigation support

- I want to buy a tractor but cannot afford it

- I want to install a solar pump

- My crop was damaged due to rain

- I grow ragi. Which schemes can help me?

- I want to start organic farming

- I need a farm pond for rainwater storage

- What schemes are available for coffee farmers?
""")

# --------------------------------------------------
# CHAT HISTORY
# --------------------------------------------------

for msg in st.session_state.messages:

    with st.chat_message(msg["role"]):

        st.markdown(msg["content"])

# --------------------------------------------------
# CHAT INPUT
# --------------------------------------------------

query = st.chat_input(
    "Ask your farming question..."
)

if query:

    # -----------------------------
    # USER MESSAGE
    # -----------------------------

    with st.chat_message("user"):

        st.markdown(query)

    st.session_state.messages.append(
        {
            "role": "user",
            "content": query
        }
    )

    # -----------------------------
    # ENHANCED QUERY
    # -----------------------------

    enhanced_query = f"""
Farmer Information

Land Size: {land_size} acres
Category: {category}
Crop: {crop}
District: {district}

Question:

{query}
"""

    # -----------------------------
    # ASSISTANT RESPONSE
    # -----------------------------

    with st.chat_message("assistant"):

        with st.spinner(
            "Analyzing schemes and recommendations..."
        ):

            try:

                result = graph.invoke(
                    {
                        "question": enhanced_query
                    }
                )

                answer = result["generation"]

                retrieved_sources = result.get(
                    "retrieved_sources",
                    []
                )

            except Exception as e:

                answer = f"""
Error:

{str(e)}
"""

                retrieved_sources = []

        # -----------------------------
        # RESPONSE CARD
        # -----------------------------

        st.markdown(
            f"""
<div class="response-card">

{answer}

</div>
""",
            unsafe_allow_html=True
        )

        # -----------------------------
        # AGENT WORKFLOW
        # -----------------------------

        with st.expander(
            "🔬 Agent Workflow"
        ):

            st.markdown("""
### Routing

✅ Intelligent Query Router (Groq)

Determines whether the query should use:

- ChromaDB Knowledge Base
- Tavily Web Search

---

### Retrieval

✅ ChromaDB Vector Store

Knowledge Base:

- 17 Government Scheme Documents
- Karnataka State Schemes
- Central Government Schemes

---

### Document Grading

✅ Groq Llama 3.3 70B

Each retrieved document is evaluated for relevance before answer generation.

---

### Generation

✅ Gemini 2.5 Flash

Generates the final farmer-friendly recommendation.

---

### Framework

✅ LangGraph StateGraph

Agentic workflow containing:

Router → Retriever → Grader → Generator
""")

        # -----------------------------
        # RETRIEVED DOCUMENTS
        # -----------------------------

        with st.expander(
            "📄 Retrieved Documents"
        ):

            if retrieved_sources:

                st.success(
                    f"{len(retrieved_sources)} documents retrieved"
                )

                for source in retrieved_sources:

                    st.markdown(
                        f"✅ {source}"
                    )

            else:

                st.info(
                    "No retrieved documents available"
                )

    st.session_state.messages.append(
        {
            "role": "assistant",
            "content": answer
        }
    )

# --------------------------------------------------
# FOOTER
# --------------------------------------------------

st.divider()

st.caption(
    "Built using LangGraph • ChromaDB • Groq • Gemini • Tavily"
)