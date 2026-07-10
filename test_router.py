from src.workflow.chains.router import (
    question_router
)

questions = [

    "What is PM Kisan?",

    "How does PMFBY work?",

    "What is today's tomato price in Mysore?",

    "What is today's weather in Mandya?"
]


for q in questions:

    result = question_router.invoke(
        {"question": q}
    )

    print()

    print(q)

    print(result)