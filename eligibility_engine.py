from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from decimal import Decimal, ROUND_HALF_UP

app = FastAPI(title="InsurCore Eligibility & Premium Engine", version="1.0")

class QuoteRequest(BaseModel):
    product_id: str
    base_rate: float
    age: int
    coverage_amount: float

class QuoteResponse(BaseModel):
    product_id: str
    base_rate: float
    age: int
    coverage_amount: float
    calculated_premium: float
    status: str

@app.post("/api/v1/engine/calculate-quote", response_model=QuoteResponse)
async def calculate_quote(request: QuoteRequest):
    try:
        # Convert inputs to high-precision Decimal to prevent rounding errors
        base_rate = Decimal(str(request.base_rate))
        age = request.age
        coverage_amount = Decimal(str(request.coverage_amount))

        # Basic Underwriting Business Rules & Risk Multiplier based on Age
        if age < 18 or age > 100:
            raise HTTPException(status_code=400, detail="Age must be between 18 and 100 for eligibility.")

        risk_factor = Decimal("1.0")
        if age > 50:
            risk_factor = Decimal("1.5")
        elif age > 35:
            risk_factor = Decimal("1.2")

        # Premium formula: (Base Rate * (Coverage Amount / 10000) * Risk Factor)
        unit_coverage = coverage_amount / Decimal("10000")
        raw_premium = base_rate * unit_coverage * risk_factor

        # Round to 2 decimal places with decimal-precise rounding
        calculated_premium = float(raw_premium.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))

        return {
            "product_id": request.product_id,
            "base_rate": float(base_rate),
            "age": age,
            "coverage_amount": float(coverage_amount),
            "calculated_premium": calculated_premium,
            "status": "ELIGIBLE"
        }
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "Eligibility Engine running successfully"}