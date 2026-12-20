def analyze_connection(
    connection_gap_min: int,
    transfer_time_min: int,
    arrival_delay_min: int,
    uncertainty_min: int = 0,
):
    available_time = connection_gap_min - transfer_time_min
    remaining_time = available_time - arrival_delay_min - uncertainty_min

    if remaining_time < 0:
        risk_level = "MISSED"
    elif remaining_time < 5:
        risk_level = "HIGH"
    elif remaining_time < 15:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    risk_score = max(0, min(100, 100 - remaining_time * 4))

    return {
        "available_transfer_time_min": available_time,
        "remaining_time_min": remaining_time,
        "risk_level": risk_level,
        "risk_score": risk_score,
        "recommendation": (
            "Find an alternative connection."
            if risk_level in ["MISSED", "HIGH"]
            else "Monitor your connecting train."
            if risk_level == "MEDIUM"
            else "Your connection currently looks safe."
        ),
        "calculation_type": "rule_based_heuristic",
    }
