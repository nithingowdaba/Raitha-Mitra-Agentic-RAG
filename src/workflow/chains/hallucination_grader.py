from pydantic import BaseModel, Field

from langchain_core.prompts import ChatPromptTemplate

from src.models.model import groq_llm


class GradeHallucination(BaseModel):

    binary_score: str = Field(
        description="yes or no"
    )


hallucination_prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
Determine whether the answer is fully
supported by the supplied documents.

Return only yes or no.
"""
        ),
        (
            "human",
            """
Documents:

{documents}

Answer:

{generation}
"""
        )
    ]
)

groq_hallucination_grader = (
    hallucination_prompt
    |
    groq_llm.with_structured_output(
        GradeHallucination
    )
)