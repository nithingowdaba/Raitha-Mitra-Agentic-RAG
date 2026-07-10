from typing import Literal

from pydantic import BaseModel, Field

from src.models.model import groq_llm

from src.workflow.prompts.router_prompt import (
    router_prompt
)


class RouteQuery(BaseModel):

    datasource: Literal[
        "vectorstore",
        "websearch"
    ] = Field(
        description=
        "Route question to vectorstore or websearch"
    )


question_router = (
    router_prompt
    | groq_llm.with_structured_output(
        RouteQuery
    )
)