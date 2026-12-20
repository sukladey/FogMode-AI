# FogMode AI

Smart Railway Connection Protection System

A railway connection intelligence prototype that assesses the risk of missing connecting trains using transfer time, arrival delay, and uncertainty.

## Technology Stack
- React and Vite
- Python and FastAPI
- Python risk engine
- AWS SAM and Lambda-compatible handler
- Pytest

## Testing
12 automated tests passed.

## AWS Status
SAM template validation, build, and packaged Lambda handler testing completed locally. No cloud deployment has been performed.

## Limitations
Live railway and weather feeds are not connected. Risk scores are heuristic indicators, not calibrated probabilities.

## Application Screenshot

![FogMode AI Dashboard](frontend/public/fogmode-dashboard.png)
