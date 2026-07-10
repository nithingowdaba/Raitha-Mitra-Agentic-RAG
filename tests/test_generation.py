from src.workflow.nodes.retrieve import (
    retrieve
)

from src.workflow.nodes.grade_documents import (
    grade_documents
)

from src.workflow.nodes.generate import (
    generate
)


state = {

    "question":
    "Explain PM Kisan Scheme"
}

state = retrieve(state)

state = grade_documents(state)

state = generate(state)

print()

print(state["generation"])