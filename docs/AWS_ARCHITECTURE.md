# FogMode AI — AWS Architecture

## Project Overview
FogMode AI is a railway connection protection system that evaluates the risk of missing a connecting train due to arrival delays, transfer time, and fog-related uncertainty.

## Proposed AWS Architecture

### 1. Amazon API Gateway
Provides secure HTTP endpoints for the frontend and passenger journey requests.

### 2. AWS Lambda
Executes the connection-risk calculation and generates risk assessments.

### 3. Amazon DynamoDB
Stores journey information, connection assessments, and monitoring state.

### 4. Amazon EventBridge
Schedules periodic connection monitoring and triggers automated checks.

### 5. Amazon SNS
Sends notifications when a passenger's connection risk becomes high or critical.

## Processing Flow
1. Passenger submits two connecting train services.
2. Frontend sends journey information to the API.
3. Lambda calculates available transfer time and remaining connection time.
4. DynamoDB stores the journey and assessment.
5. EventBridge schedules future monitoring.
6. SNS sends alerts when configured risk conditions are met.

## Current Implementation Status

- React frontend: Implemented.
- FastAPI backend: Implemented.
- Rule-based risk engine: Implemented.
- Automated risk tests: 12 passing.
- AWS deployment: Not yet implemented.
- Live railway data: Not connected.
- Live weather data: Not connected.
- Passenger notifications: Not connected.

## Important Limitation
The current prototype uses manually supplied delay and uncertainty values. Risk scores are heuristic indicators and are not statistically calibrated probabilities.
