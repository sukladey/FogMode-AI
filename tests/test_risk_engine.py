import pytest

from backend.app.services.risk_engine import analyze_connection


@pytest.mark.parametrize(
    "gap,transfer,delay,uncertainty,expected_risk,expected_remaining",
    [
        (60, 10, 5, 0, "LOW", 45),
        (30, 10, 12, 3, "MEDIUM", 5),
        (25, 10, 12, 2, "HIGH", 1),
        (20, 10, 15, 0, "MISSED", -5),
        (25, 10, 0, 0, "LOW", 15),
        (24, 10, 0, 0, "MEDIUM", 14),
        (15, 10, 0, 0, "MEDIUM", 5),
        (14, 10, 0, 0, "HIGH", 4),
        (10, 10, 0, 0, "HIGH", 0),
        (9, 10, 0, 0, "MISSED", -1),
    ],
)
def test_connection_risk_thresholds(
    gap, transfer, delay, uncertainty, expected_risk, expected_remaining
):
    result = analyze_connection(gap, transfer, delay, uncertainty)

    assert result["risk_level"] == expected_risk
    assert result["remaining_time_min"] == expected_remaining


def test_risk_score_stays_within_bounds():
    result = analyze_connection(30, 10, 12, 3)

    assert 0 <= result["risk_score"] <= 100


def test_result_identifies_heuristic_calculation():
    result = analyze_connection(30, 10, 12, 3)

    assert result["calculation_type"] == "rule_based_heuristic"
