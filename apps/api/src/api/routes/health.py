from typing import Literal

from fastapi import APIRouter, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel

from src.core.database import ping

API_VERSION = "0.1.0"

router = APIRouter(tags=["health"])


class HealthResponse(BaseModel):
    status: Literal["healthy", "degraded"]
    database: Literal["ok", "unreachable"]
    version: str


@router.get(
    "/health",
    response_model=HealthResponse,
    responses={503: {"model": HealthResponse}},
)
async def health() -> HealthResponse | JSONResponse:
    db_ok = await ping()
    payload = HealthResponse(
        status="healthy" if db_ok else "degraded",
        database="ok" if db_ok else "unreachable",
        version=API_VERSION,
    )
    if db_ok:
        return payload
    return JSONResponse(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        content=payload.model_dump(),
    )
