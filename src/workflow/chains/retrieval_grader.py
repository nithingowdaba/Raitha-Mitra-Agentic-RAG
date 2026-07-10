from pydantic import BaseModel, Field

from langchain_core.prompts import ChatPromptTemplate

from src.models.model import groq_llm


class GradeDocuments(BaseModel):

    binary_score: str = Field(
        description="yes or no"
    )


grader_prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are a document relevance grader.

If the document contains information
relevant to the question,
return yes.

Otherwise return no.
"""
        ),
        (
            "human",
            """
Document:

{document}

Question:

{question}
"""
        )
    ]
)

groq_retrieval_grader = (
    grader_prompt
    |
    groq_llm.with_structured_output(
        GradeDocuments
    )
)