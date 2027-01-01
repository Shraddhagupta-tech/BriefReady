import os
import json
import httpx
from dotenv import load_dotenv
load_dotenv()

from schemas import AnalysisResult
from prompts import (
    SYSTEM_PROMPT,
    create_analysis_prompt
)


API_URL = os.getenv("LLM_API_URL")
API_KEY = os.getenv("LLM_API_KEY")
MODEL = os.getenv("LLM_MODEL")


async def analyse_project(project_request: str):
    if not API_URL or not API_KEY or not MODEL:
        raise RuntimeError(
            "LLM API configuration is incomplete."
        )

    prompt = create_analysis_prompt(project_request)

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": MODEL,
        "messages": [
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        "response_format": {
        "type": "json_schema",
        "json_schema": {
            "name": "analysis_result",
            "strict": True,
            "schema": AnalysisResult.model_json_schema()
        }
        },
        "temperature": 0.1,
        "max_completion_tokens": 8192
    }

    async with httpx.AsyncClient(
        timeout=90.0
    ) as client:

        response = await client.post(
            API_URL,
            headers=headers,
            json=payload
        )

        # response.raise_for_status()
        if response.status_code != 200:
            error_data = response.json()

            print("Groq API Error:", error_data)

            raise RuntimeError(
                error_data.get("error", {}).get(
                    "message",
                    "Groq generation failed"
        )
    )

        response_data = response.json()

    ai_output = response_data[
        "choices"
    ][0]["message"]["content"]

    parsed_output = json.loads(ai_output)

    # Validate the AI response against Pydantic
    structured_result = AnalysisResult.model_validate(
        parsed_output
    )

    return structured_result
