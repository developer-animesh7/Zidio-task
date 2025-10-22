import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resumeAPI, projectAPI, courseAPI, achievementAPI, skillAPI } from '../services/api';
import { FileText, Plus, Briefcase, BookOpen, Award, Code, TrendingUp, Sparkles, ExternalLink } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [projects, setProjects] = useState([]);
  const [courses, setCourses] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const [resumesRes, projectsRes, coursesRes, achievementsRes, skillsRes] = await Promise.all([
        resumeAPI.getUserResumes(user.id),
        projectAPI.getUserProjects(user.id),
        courseAPI.getUserCourses(user.id),
        achievementAPI.getUserAchievements(user.id),
        skillAPI.getUserSkills(user.id)
      ]);

      setResumes(resumesRes.data);
      setProjects(projectsRes.data);
      setCourses(coursesRes.data);
      setAchievements(achievementsRes.data);
      setSkills(skillsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { icon: <FileText className="h-8 w-8" />, label: 'Resumes', count: resumes.length, color: 'blue', gradient: 'from-blue-500 to-cyan-500' },
    { icon: <Briefcase className="h-8 w-8" />, label: 'Projects', count: projects.length, color: 'green', gradient: 'from-green-500 to-emerald-500' },
    { icon: <BookOpen className="h-8 w-8" />, label: 'Courses', count: courses.length, color: 'purple', gradient: 'from-purple-500 to-pink-500' },
    { icon: <Award className="h-8 w-8" />, label: 'Achievements', count: achievements.length, color: 'yellow', gradient: 'from-yellow-500 to-orange-500' },
    { icon: <Code className="h-8 w-8" />, label: 'Skills', count: skills.length, color: 'red', gradient: 'from-red-500 to-pink-500' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="loading-spinner"></div>
          <p className="text-xl text-gray-600 mt-4 animate-pulse">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-6">
        {/* Welcome Section */}
        <div className="mb-10 animate-fadeIn">
          <div className="flex items-center space-x-3 mb-3">
            <Sparkles className="h-8 w-8 text-purple-600" />
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome back, {user?.full_name}!
            </h1>
          </div>
          <p className="text-xl text-gray-700 flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            <span>Manage your professional profile and resumes</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="group relative glass-card rounded-2xl p-6 hover:shadow-glow transition-all duration-300 transform hover:-translate-y-2 animate-slideInLeft"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full -mr-6 -mt-6 group-hover:opacity-20 transition-opacity`}></div>
              <div className={`text-${stat.color}-600 mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              <div className="text-4xl font-extrabold text-gray-900 mb-2 group-hover:text-${stat.color}-600 transition-colors">
                {stat.count}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
              <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${stat.gradient} w-0 group-hover:w-full transition-all duration-300 rounded-full`}></div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="glass-card rounded-2xl p-8 mb-10 animate-fadeIn shadow-lg">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/resume/new"
              className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-6 rounded-xl hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div className="relative flex items-center justify-center space-x-3">
                <Plus className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
                <span className="font-bold text-lg">Create New Resume</span>
              </div>
            </Link>
            <Link
              to="/add-project"
              className="group relative overflow-hidden bg-gradient-to-r from-green-500 to-emerald-500 text-white py-6 rounded-xl hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div className="relative flex items-center justify-center space-x-3">
                <Plus className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
                <span className="font-bold text-lg">Add Project</span>
              </div>
            </Link>
            <Link
              to="/add-course"
              className="group relative overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 text-white py-6 rounded-xl hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div className="relative flex items-center justify-center space-x-3">
                <Plus className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
                <span className="font-bold text-lg">Add Course</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Resumes Section */}
        <div className="glass-card rounded-2xl p-8 animate-fadeIn shadow-lg">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Your Resumes</h2>
            </div>
            <Link
              to="/resume/new"
              className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-glow transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
            >
              <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
              <span className="font-bold">New Resume</span>
            </Link>
          </div>

          {resumes.length === 0 ? (
            <div className="text-center py-20 animate-fadeIn">
              <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="h-12 w-12 text-gray-400" />
              </div>
              <p className="text-gray-600 text-xl mb-6">You haven't created any resumes yet</p>
              <Link
                to="/resume/new"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Sparkles className="h-5 w-5" />
                <span className="font-bold">Create Your First Resume</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {resumes.map((resume, index) => (
                <Link
                  key={resume.id}
                  to={`/resume/${resume.id}`}
                  className="group relative bg-white rounded-xl p-8 border-2 border-gray-100 hover:border-blue-400 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slideInRight"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute top-4 right-4">
                    <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div className="mb-4">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {resume.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 flex items-center space-x-2">
                      <span>📅</span>
                      <span>Updated: {new Date(resume.updated_at).toLocaleDateString()}</span>
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${resume.is_public ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      {resume.is_public ? '🌐 Public' : '🔒 Private'}
                    </span>
                    <span className="text-blue-600 group-hover:text-blue-700 font-bold flex items-center space-x-1">
                      <span>View</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
