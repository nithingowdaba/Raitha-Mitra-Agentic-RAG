from pydantic import BaseModel, Field

from langchain_core.prompts import ChatPromptTemplate

from src.models.model import groq_llm


class GradeAnswer(BaseModel):

    binary_score: str = Field(
        description="yes or no"
    )


answer_prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
Determine whether the answer
sufficiently answers the question.

Return only yes or no.
"""
        ),
        (
            "human",
            """
Question:

{question}

Answer:

{generation}
"""
        )
    ]
)

groq_answer_grader = (
    answer_prompt
    |
    groq_llm.with_structured_output(
        GradeAnswer
    )
)