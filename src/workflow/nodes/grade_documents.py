from src.workflow.chains.retrieval_grader import (
    groq_retrieval_grader
)


def grade_documents(state):

    print("---GRADE DOCUMENTS---")

    question = state["question"]

    documents = state["documents"]

    filtered_docs = []

    for doc in documents:

        source = doc.metadata.get(
            "source",
            "unknown"
        )

        result = groq_retrieval_grader.invoke(
            {
                "question": question,
                "document": doc.page_content
            }
        )

        print(
            f"{source} | "
            f"Groq={result.binary_score}"
        )

        if result.binary_score.lower() == "yes":

            filtered_docs.append(doc)

    # ---------------------------------
    # Remove duplicate source files
    # ---------------------------------

    unique_docs = []

    seen_sources = set()

    for doc in filtered_docs:

        source = doc.metadata.get(
            "source",
            "unknown"
        )

        if source not in seen_sources:

            seen_sources.add(source)

            unique_docs.append(doc)

    print(
        f"Relevant Documents After Deduplication: "
        f"{len(unique_docs)}"
    )

    return {
    "question": question,
    "documents": unique_docs,
    "retrieved_sources": state.get(
        "retrieved_sources",
        []
    )
    }