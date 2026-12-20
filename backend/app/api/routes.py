from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from backend.app.services.risk_engine import analyze_connection

router = APIRouter(prefix="/api/v1/connections", tags=["Connections"])


class ConnectionRequest(BaseModel):
    connection_gap_min: int = Field(ge=1, le=600)
    transfer_time_min: int = Field(ge=0, le=300)
    arrival_delay_min: int = Field(ge=0, le=1440)
    uncertainty_min: int = Field(default=0, ge=0, le=300)


@router.post("/analyze")
def connection_analysis(request: ConnectionRequest):
    if request.transfer_time_min > request.connection_gap_min:
        raise HTTPException(
            status_code=422,
            detail="Transfer time cannot exceed the scheduled connection gap."
        )

    return analyze_connection(
        connection_gap_min=request.connection_gap_min,
        transfer_time_min=request.transfer_time_min,
        arrival_delay_min=request.arrival_delay_min,
        uncertainty_min=request.uncertainty_min,
    )
