from typing import List, Dict
from datetime import datetime

class ResumeGeneratorService:
    """Service to auto-generate professional resume summaries"""
    
    @staticmethod
    def generate_summary(user_data: Dict, projects: List, courses: List, achievements: List, skills: List) -> str:
        """
        Generate a professional resume summary based on user's achievements
        """
        summary_parts = []
        
        # Introduction
        name = user_data.get('full_name', 'Professional')
        summary_parts.append(f"Dynamic and results-driven professional")
        
        # Skills section
        if skills:
            skill_names = [skill.name for skill in skills[:5]]
            if skill_names:
                skills_str = ", ".join(skill_names)
                summary_parts.append(f"with expertise in {skills_str}")
        
        # Projects experience
        if projects:
            verified_projects = [p for p in projects if p.is_verified]
            project_count = len(projects)
            if project_count > 0:
                summary_parts.append(f"Demonstrated technical proficiency through {project_count}+ hands-on projects")
        
        # Courses and learning
        if courses:
            verified_courses = [c for c in courses if c.is_verified]
            platform_names = list(set([c.platform for c in courses[:3]]))
            if platform_names:
                platforms_str = ", ".join(platform_names)
                summary_parts.append(f"Continuously expanding knowledge through platforms like {platforms_str}")
        
        # Achievements
        if achievements:
            achievement_types = list(set([a.type for a in achievements]))
            if 'hackathon' in achievement_types:
                summary_parts.append("Proven problem-solving abilities through hackathon participation")
            if 'internship' in achievement_types:
                summary_parts.append("with practical industry experience")
        
        # Combine all parts
        summary = ". ".join(summary_parts)
        
        # Add closing statement
        summary += ". Passionate about leveraging technology to create innovative solutions and drive impactful results."
        
        return summary
    
    @staticmethod
    def extract_technical_skills(projects: List, courses: List) -> List[str]:
        """Extract unique technical skills from projects and courses"""
        skills = set()
        
        for project in projects:
            if project.technologies:
                techs = [t.strip() for t in project.technologies.split(',')]
                skills.update(techs)
        
        for course in courses:
            if course.skills_learned:
                learned = [s.strip() for s in course.skills_learned.split(',')]
                skills.update(learned)
        
        return list(skills)
    
    @staticmethod
    def calculate_experience_years(projects: List, achievements: List) -> float:
        """Calculate total years of experience from dated activities"""
        dates = []
        
        for project in projects:
            if project.start_date:
                dates.append(project.start_date)
        
        for achievement in achievements:
            if achievement.date_achieved:
                dates.append(achievement.date_achieved)
        
        if not dates:
            return 0
        
        earliest = min(dates)
        years = (datetime.utcnow() - earliest).days / 365.25
        return round(years, 1)
