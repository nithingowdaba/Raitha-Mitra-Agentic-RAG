from typing import List
from typing import TypedDict


class GraphState(TypedDict):

    question: str

    documents: List

    generation: str

    retrieved_sources: List[str]