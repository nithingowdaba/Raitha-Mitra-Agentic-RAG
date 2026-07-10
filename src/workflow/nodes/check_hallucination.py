from src.workflow.chains.hallucination_grader import (
    groq_hallucination_grader
)


def check_hallucination(state):

    print("---CHECK HALLUCINATION---")

    documents = state["documents"]

    generation = state["generation"]

    docs_text = ""

    for doc in documents:

        if hasattr(doc, "page_content"):

            docs_text += doc.page_content + "\n\n"

        else:

            docs_text += str(doc) + "\n\n"

    result = groq_hallucination_grader.invoke(
        {
            "documents": docs_text,
            "generation": generation
        }
    )

    if result.binary_score.lower() == "yes":

        return "grounded"

    return "not_grounded"