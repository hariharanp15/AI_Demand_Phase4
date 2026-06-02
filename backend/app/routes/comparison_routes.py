from fastapi import APIRouter
from app.services.comparison_service import ComparisonService

router = APIRouter(
    prefix="/comparison",
    tags=["Forecast Comparison"]
)

@router.get("/dashboard")
def dashboard():

    actual = [100,120,130,140,150]

    forecasts = {
        "LSTM":[102,118,131,139,152],
        "XGBoost":[95,122,128,142,149],
        "Prophet":[98,121,135,138,151]
    }

    comparison = ComparisonService.compare_models(
        actual,
        forecasts
    )

    confidence = ComparisonService.confidence_score(
        forecasts["LSTM"]
    )

    recommendation = ComparisonService.business_recommendation(
        18
    )

    return {
        "comparison": comparison,
        "confidence": confidence,
        "recommendation": recommendation
    }