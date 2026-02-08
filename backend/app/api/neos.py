from fastapi import APIRouter, HTTPException
from typing import Optional
from app.services.nasa import fetch_neo_feed
from app.services.risk import calculate_risk_score, get_risk_category
from app.core.config import settings

router = APIRouter()

@router.get("/test-api")
def test_nasa_api():
    """Test NASA API connection and return API key status"""
    try:
        data = fetch_neo_feed()
        return {
            "status": "success",
            "api_key_active": settings.NASA_API_KEY != "DEMO_KEY",
            "api_key_type": "DEMO_KEY" if settings.NASA_API_KEY == "DEMO_KEY" else "CUSTOM_KEY",
            "data_source": "NASA NeoWs API (Live)",
            "element_count": data.get("element_count", 0)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"NASA API error: {str(e)}")

@router.get("/feed")
def get_neo_feed(start_date: Optional[str] = None, end_date: Optional[str] = None):
    try:
        data = fetch_neo_feed(start_date, end_date)
        
        asteroids = []
        for date, neos in data.get("near_earth_objects", {}).items():
            for neo in neos:
                approach = neo["close_approach_data"][0] if neo["close_approach_data"] else {}
                risk_score = calculate_risk_score(neo)
                
                asteroids.append({
                    "id": neo["id"],
                    "name": neo["name"],
                    "diameter_m": neo["estimated_diameter"]["meters"]["estimated_diameter_max"],
                    "velocity_kmh": approach.get("relative_velocity", {}).get("kilometers_per_hour"),
                    "is_hazardous": neo["is_potentially_hazardous_asteroid"],
                    "distance_km": approach.get("miss_distance", {}).get("kilometers"),
                    "approach_date": approach.get("close_approach_date"),
                    "risk_score": risk_score,
                    "risk_category": get_risk_category(risk_score)
                })
        
        return {"count": len(asteroids), "asteroids": asteroids}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"NASA API error: {str(e)}")
