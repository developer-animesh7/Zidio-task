from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import init_db
from .routes import auth, resumes, user_data
# Import all models to ensure they are registered with SQLAlchemy
from .models import User, Resume, Project, Course, Achievement, Skill

# Initialize FastAPI app
app = FastAPI(
    title="Resume Ecosystem API",
    description="Backend API for the Resume Building & Career Ecosystem",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
@app.on_event("startup")
def startup_event():
    init_db()

# Include routers
app.include_router(auth.router)
app.include_router(resumes.router)
app.include_router(user_data.router)

# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Welcome to Resume Ecosystem API",
        "version": "1.0.0",
        "docs": "/docs",
        "endpoints": {
            "auth": "/auth",
            "resumes": "/resumes",
            "user_data": "/data"
        }
    }

# Health check
@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
