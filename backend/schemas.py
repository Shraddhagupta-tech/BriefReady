
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Literal

# Common parent model
class StrictBaseModel(BaseModel):
    model_config = ConfigDict(
        extra="forbid"
    )


class ConfirmedRequirement(StrictBaseModel):
    id: str
    requirement: str
    evidence: str
    category: str


class UnclearRequirement(StrictBaseModel):
    id: str
    wording: str
    evidence: str
    explanation: str


class MissingDecision(StrictBaseModel):
    id: str
    topic: str
    reason: str
    importance: Literal["high", "medium", "low"]


class ClarificationQuestion(StrictBaseModel):
    id: str
    question: str
    related_item_id: str
    priority: Literal["high", "medium", "low"]
    reason: str


class Deliverable(StrictBaseModel):
    id: str
    name: str
    description: str
    status:str | None
    # status: Literal["pending", "confirmed"] = "pending"


class ProjectBrief(StrictBaseModel):
    project_title: str
    project_summary: str
    objectives: List[str]
    deliverables: List[Deliverable]
    responsibilities: List[str]
    definition_of_done: List[str]


class AnalysisResult(StrictBaseModel):
    confirmed_requirements: List[ConfirmedRequirement]
    unclear_requirements: List[UnclearRequirement]
    missing_decisions: List[MissingDecision]
    clarification_questions: List[ClarificationQuestion]
    project_brief: ProjectBrief


class AnalyzeRequest(StrictBaseModel):
    project_request: str = Field(
        min_length=20,
        max_length=20000
    )


class AnalyzeResponse(StrictBaseModel):
    success: bool
    data: AnalysisResult
