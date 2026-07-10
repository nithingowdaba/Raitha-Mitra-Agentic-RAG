from src.workflow.chains.generation import (
    rag_chain
)


def generate(state):

    print("---GENERATE---")

    question = state["question"]

    documents = state["documents"]

    context = ""

    for doc in documents:

        # Chroma retrieval returns Document objects
        if hasattr(doc, "page_content"):

            context += doc.page_content + "\n\n"

        # Web search returns plain strings
        else:

            context += str(doc) + "\n\n"

    response = rag_chain.invoke(
        {
            "question": question,
            "context": context
        }
    )

    return {
        "question": question,
        "documents": documents,
        "generation": response.content
    }