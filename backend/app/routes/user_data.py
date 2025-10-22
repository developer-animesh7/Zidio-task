from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.project import Project
from ..models.course import Course
from ..models.achievement import Achievement
from ..models.skill import Skill
from ..schemas import (
    ProjectCreate, ProjectResponse,
    CourseCreate, CourseResponse,
    AchievementCreate, AchievementResponse,
    SkillCreate, SkillResponse,
    UserProfileResponse
)

router = APIRouter(prefix="/data", tags=["User Data"])

# Projects endpoints
@router.post("/projects", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_project(project_data: ProjectCreate, user_id: int, db: Session = Depends(get_db)):
    """Add a new project"""
    new_project = Project(user_id=user_id, **project_data.dict())
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project

@router.get("/projects/user/{user_id}", response_model=List[ProjectResponse])
def get_user_projects(user_id: int, db: Session = Depends(get_db)):
    """Get all projects for a user"""
    return db.query(Project).filter(Project.user_id == user_id).all()

# Courses endpoints
@router.post("/courses", response_model=CourseResponse, status_code=status.HTTP_201_CREATED)
def create_course(course_data: CourseCreate, user_id: int, db: Session = Depends(get_db)):
    """Add a new course"""
    new_course = Course(user_id=user_id, **course_data.dict())
    db.add(new_course)
    db.commit()
    db.refresh(new_course)
    return new_course

@router.get("/courses/user/{user_id}", response_model=List[CourseResponse])
def get_user_courses(user_id: int, db: Session = Depends(get_db)):
    """Get all courses for a user"""
    return db.query(Course).filter(Course.user_id == user_id).all()

# Achievements endpoints
@router.post("/achievements", response_model=AchievementResponse, status_code=status.HTTP_201_CREATED)
def create_achievement(achievement_data: AchievementCreate, user_id: int, db: Session = Depends(get_db)):
    """Add a new achievement"""
    new_achievement = Achievement(user_id=user_id, **achievement_data.dict())
    db.add(new_achievement)
    db.commit()
    db.refresh(new_achievement)
    return new_achievement

@router.get("/achievements/user/{user_id}", response_model=List[AchievementResponse])
def get_user_achievements(user_id: int, db: Session = Depends(get_db)):
    """Get all achievements for a user"""
    return db.query(Achievement).filter(Achievement.user_id == user_id).all()

# Skills endpoints
@router.post("/skills", response_model=SkillResponse, status_code=status.HTTP_201_CREATED)
def create_skill(skill_data: SkillCreate, user_id: int, db: Session = Depends(get_db)):
    """Add a new skill"""
    new_skill = Skill(user_id=user_id, **skill_data.dict())
    db.add(new_skill)
    db.commit()
    db.refresh(new_skill)
    return new_skill

@router.get("/skills/user/{user_id}", response_model=List[SkillResponse])
def get_user_skills(user_id: int, db: Session = Depends(get_db)):
    """Get all skills for a user"""
    return db.query(Skill).filter(Skill.user_id == user_id).all()

@router.delete("/projects/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(project_id: int, db: Session = Depends(get_db)):
    """Delete a project"""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
    return None

@router.delete("/courses/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_course(course_id: int, db: Session = Depends(get_db)):
    """Delete a course"""
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    db.delete(course)
    db.commit()
    return None

@router.delete("/achievements/{achievement_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_achievement(achievement_id: int, db: Session = Depends(get_db)):
    """Delete an achievement"""
    achievement = db.query(Achievement).filter(Achievement.id == achievement_id).first()
    if not achievement:
        raise HTTPException(status_code=404, detail="Achievement not found")
    db.delete(achievement)
    db.commit()
    return None

@router.delete("/skills/{skill_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_skill(skill_id: int, db: Session = Depends(get_db)):
    """Delete a skill"""
    skill = db.query(Skill).filter(Skill.id == skill_id).first()
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")
    db.delete(skill)
    db.commit()
    return None
