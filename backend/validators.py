
from schemas import AnalysisResult

def validate_evidence(
    original_request: str,
    result: AnalysisResult
):

    errors = []

    # Validate confirmed requirements
    for item in result.confirmed_requirements:

        if not item.evidence.strip():
            errors.append(
                f"{item.id}: Missing evidence."
            )

        elif item.evidence not in original_request:
            errors.append(
                f"{item.id}: Evidence not found "
                "in original request."
            )

    # Validate unclear requirements
    for item in result.unclear_requirements:

        if not item.evidence.strip():
            errors.append(
                f"{item.id}: Missing evidence."
            )

        elif item.evidence not in original_request:
            errors.append(
                f"{item.id}: Unclear requirement "
                "evidence not found."
            )

    # Validate clarification question references
    valid_ids = {
        item.id for item in result.unclear_requirements
    }

    valid_ids.update(
        item.id for item in result.missing_decisions
    )

    for question in result.clarification_questions:

        if question.related_item_id not in valid_ids:
            errors.append(
                f"{question.id}: Invalid related item ID."
            )

    return errors
