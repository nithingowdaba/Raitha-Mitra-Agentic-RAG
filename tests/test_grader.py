from src.workflow.nodes.retrieve import retrieve

from src.workflow.nodes.grade_documents import (
    grade_documents
)


state = {

    "question":
    "What is PM Kisan Scheme?"
}

state = retrieve(state)

print(
    f"\nRetrieved: {len(state['documents'])}"
)

state = grade_documents(state)

print(
    f"\nAfter Grading: {len(state['documents'])}"
)