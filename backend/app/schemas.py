from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    username: str
    full_name: str
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Authentication Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class LoginRequest(BaseModel):
    username: str
    password: str

# Resume Schemas
class ResumeBase(BaseModel):
    title: str
    summary: Optional[str] = None
    education: Optional[str] = None
    experience: Optional[str] = None
    template_style: str = "modern"
    is_public: bool = False

class ResumeCreate(ResumeBase):
    pass

class ResumeResponse(ResumeBase):
    id: int
    user_id: int
    auto_generated_summary: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Project Schemas
class ProjectBase(BaseModel):
    title: str
    description: str
    technologies: Optional[str] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    project_url: Optional[str] = None
    github_url: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class ProjectResponse(ProjectBase):
    id: int
    user_id: int
    is_verified: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Course Schemas
class CourseBase(BaseModel):
    title: str
    platform: str
    description: Optional[str] = None
    completion_date: Optional[datetime] = None
    certificate_url: Optional[str] = None
    skills_learned: Optional[str] = None

class CourseCreate(CourseBase):
    pass

class CourseResponse(CourseBase):
    id: int
    user_id: int
    is_verified: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Achievement Schemas
class AchievementBase(BaseModel):
    title: str
    type: str
    organization: Optional[str] = None
    description: Optional[str] = None
    date_achieved: Optional[datetime] = None
    certificate_url: Optional[str] = None

class AchievementCreate(AchievementBase):
    pass

class AchievementResponse(AchievementBase):
    id: int
    user_id: int
    is_verified: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Skill Schemas
class SkillBase(BaseModel):
    name: str
    category: Optional[str] = None
    proficiency_level: Optional[str] = None

class SkillCreate(SkillBase):
    pass

class SkillResponse(SkillBase):
    id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Complete User Profile
class UserProfileResponse(BaseModel):
    user: UserResponse
    projects: List[ProjectResponse]
    courses: List[CourseResponse]
    achievements: List[AchievementResponse]
    skills: List[SkillResponse]
