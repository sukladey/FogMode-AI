from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.api.routes import router

app = FastAPI(
    title="FogMode AI",
    description="Smart Train Connection Protection System",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/")
def root():
    return {
        "project": "FogMode AI",
        "message": "Never miss your connecting train.",
        "status": "running",
        "version": "1.0.0",
    }


@app.get("/api/v1/health")
def health():
    return {
        "status": "healthy",
        "service": "FogMode AI API",
    }
