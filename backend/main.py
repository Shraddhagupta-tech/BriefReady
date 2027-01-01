
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv 

from schemas import (
    AnalyzeRequest,
    AnalyzeResponse
)

from ai_services import analyse_project
from validators import validate_evidence


load_dotenv()

app = FastAPI(
    title="BriefReady API",
    description=(
        "AI-powered project requirement "
        "analysis and brief generation."
    ),
    version="1.0.0"
)
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        https://brief-ready-eta-three.vercel.app/
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# React frontend connection
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=[
#         "http://localhost:5173",
#         "http://localhost:3000"
#     ],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"]
# )


@app.get("/")
async def home():

    return {
        "message": "Welcome to BriefReady API",
        "status": "running"
    }


@app.get("/health")
async def health():

    return {
        "status": "healthy"
    }


@app.post(
    "/api/analyze",
    response_model=AnalyzeResponse
)
async def analyze_project(request: AnalyzeRequest):

    try:

        original_request = request.project_request.strip()

        # Step 1: AI analysis
        result = await analyse_project(
            original_request
        )

        # Step 2: Evidence validation
        errors = validate_evidence(
            original_request,
            result
        )

        # Reject unsupported confirmed requirements
        if errors:

            result.confirmed_requirements = [
                item
                for item in result.confirmed_requirements
                if item.evidence in original_request
                and item.evidence.strip()
            ]

            result.unclear_requirements = [
                item
                for item in result.unclear_requirements
                if item.evidence in original_request
                and item.evidence.strip()
            ]

            # Remove questions linked to invalid items
            valid_ids = {
                item.id
                for item in result.unclear_requirements
            }

            valid_ids.update(
                item.id
                for item in result.missing_decisions
            )

            result.clarification_questions = [
                question
                for question in result.clarification_questions
                if question.related_item_id in valid_ids
            ]

        return {
            "success": True,
            "data": result
        }

    except ValueError as error:

        raise HTTPException(
            status_code=422,
            detail=str(error)
        )

    except Exception as error:

        print("Analysis error:", str(error))

        raise HTTPException(
            status_code=500,
            detail=(
                "Unable to analyse the project request. "
                "Please try again."
            )
        )
