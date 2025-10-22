from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.resume import Resume
from ..models.user import User
from ..schemas import ResumeCreate, ResumeResponse
from ..services.resume_generator import ResumeGeneratorService

router = APIRouter(prefix="/resumes", tags=["Resumes"])

@router.post("/", response_model=ResumeResponse, status_code=status.HTTP_201_CREATED)
def create_resume(resume_data: ResumeCreate, user_id: int, db: Session = Depends(get_db)):
    """Create a new resume"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    new_resume = Resume(
        user_id=user_id,
        title=resume_data.title,
        summary=resume_data.summary,
        education=resume_data.education,
        experience=resume_data.experience,
        template_style=resume_data.template_style,
        is_public=resume_data.is_public
    )
    
    db.add(new_resume)
    db.commit()
    db.refresh(new_resume)
    
    return new_resume

@router.get("/{resume_id}", response_model=ResumeResponse)
def get_resume(resume_id: int, db: Session = Depends(get_db)):
    """Get a specific resume"""
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    return resume

@router.get("/user/{user_id}", response_model=List[ResumeResponse])
def get_user_resumes(user_id: int, db: Session = Depends(get_db)):
    """Get all resumes for a user"""
    resumes = db.query(Resume).filter(Resume.user_id == user_id).all()
    return resumes

@router.post("/{resume_id}/generate-summary")
def generate_resume_summary(resume_id: int, db: Session = Depends(get_db)):
    """Auto-generate resume summary based on user's data"""
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    user = db.query(User).filter(User.id == resume.user_id).first()
    
    # Get user's data
    user_data = {
        'full_name': user.full_name,
        'email': user.email
    }
    
    projects = user.projects
    courses = user.courses
    achievements = user.achievements
    skills = user.skills
    
    # Generate summary
    generated_summary = ResumeGeneratorService.generate_summary(
        user_data, projects, courses, achievements, skills
    )
    
    # Update resume
    resume.auto_generated_summary = generated_summary
    db.commit()
    db.refresh(resume)
    
    return {
        "message": "Summary generated successfully",
        "summary": generated_summary
    }

@router.put("/{resume_id}", response_model=ResumeResponse)
def update_resume(resume_id: int, resume_data: ResumeCreate, db: Session = Depends(get_db)):
    """Update an existing resume"""
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    resume.title = resume_data.title
    resume.summary = resume_data.summary
    resume.education = resume_data.education
    resume.experience = resume_data.experience
    resume.template_style = resume_data.template_style
    resume.is_public = resume_data.is_public
    
    db.commit()
    db.refresh(resume)
    
    return resume

@router.delete("/{resume_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_resume(resume_id: int, db: Session = Depends(get_db)):
    """Delete a resume"""
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    db.delete(resume)
    db.commit()
    
    return None
