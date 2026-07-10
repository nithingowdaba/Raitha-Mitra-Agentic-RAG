from src.workflow.chains.answer_grader import (
    groq_answer_grader
)


def check_answer(state):

    print("---CHECK ANSWER---")

    result = groq_answer_grader.invoke(
        {
            "question": state["question"],
            "generation": state["generation"]
        }
    )

    if result.binary_score.lower() == "yes":

        return "useful"

    return "not_useful"