from langgraph.graph import StateGraph
from langgraph.graph import END

from src.workflow.state import GraphState

from src.workflow.nodes.retrieve import retrieve
from src.workflow.nodes.grade_documents import grade_documents
from src.workflow.nodes.generate import generate
from src.workflow.nodes.web_search import web_search

from src.workflow.chains.router import (
    question_router
)


def route_question(state):

    print("---ROUTER---")

    question = state["question"]

    source = question_router.invoke(
        {
            "question": question
        }
    )

    if source.datasource == "websearch":

        print("---ROUTE TO WEB SEARCH---")

        return "websearch"

    print("---ROUTE TO VECTORSTORE---")

    return "vectorstore"


workflow = StateGraph(GraphState)


# --------------------------------
# Nodes
# --------------------------------

workflow.add_node(
    "retrieve",
    retrieve
)

workflow.add_node(
    "grade_documents",
    grade_documents
)

workflow.add_node(
    "generate",
    generate
)

workflow.add_node(
    "web_search",
    web_search
)


# --------------------------------
# Router Entry
# --------------------------------

workflow.set_conditional_entry_point(
    route_question,
    {
        "vectorstore": "retrieve",
        "websearch": "web_search"
    }
)


# --------------------------------
# Vector Path
# --------------------------------

workflow.add_edge(
    "retrieve",
    "grade_documents"
)

workflow.add_edge(
    "grade_documents",
    "generate"
)


# --------------------------------
# Web Search Path
# --------------------------------

workflow.add_edge(
    "web_search",
    "generate"
)


# --------------------------------
# End
# --------------------------------

workflow.add_edge(
    "generate",
    END
)


graph = workflow.compile()