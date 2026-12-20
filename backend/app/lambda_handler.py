import json

from app.services.risk_engine import analyze_connection


def handler(event, context):
    try:
        body = event.get("body", event)

        if isinstance(body, str):
            body = json.loads(body)

        if not isinstance(body, dict):
            raise ValueError("Request body must be a JSON object.")

        required_fields = [
            "connection_gap_min",
            "transfer_time_min",
            "arrival_delay_min",
        ]

        for field in required_fields:
            if field not in body:
                raise ValueError(f"Missing required field: {field}")

        values = {
            "connection_gap_min": body["connection_gap_min"],
            "transfer_time_min": body["transfer_time_min"],
            "arrival_delay_min": body["arrival_delay_min"],
            "uncertainty_min": body.get("uncertainty_min", 0),
        }

        for field, value in values.items():
            if isinstance(value, bool) or not isinstance(value, int):
                raise ValueError(f"{field} must be an integer.")

        if not 1 <= values["connection_gap_min"] <= 600:
            raise ValueError("Connection gap must be between 1 and 600.")

        if not 0 <= values["transfer_time_min"] <= 300:
            raise ValueError("Transfer time must be between 0 and 300.")

        if values["transfer_time_min"] > values["connection_gap_min"]:
            raise ValueError("Transfer time cannot exceed the connection gap.")

        if not 0 <= values["arrival_delay_min"] <= 1440:
            raise ValueError("Arrival delay must be between 0 and 1440.")

        if not 0 <= values["uncertainty_min"] <= 300:
            raise ValueError("Uncertainty must be between 0 and 300.")

        result = analyze_connection(**values)

        return {
            "statusCode": 200,
            "headers": {"Content-Type": "application/json"},
            "body": json.dumps(result),
        }

    except (ValueError, TypeError, json.JSONDecodeError) as exc:
        return {
            "statusCode": 400,
            "headers": {"Content-Type": "application/json"},
            "body": json.dumps({"error": str(exc)}),
        }
