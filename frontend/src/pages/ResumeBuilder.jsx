import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resumeAPI } from '../services/api';
import { Sparkles, Save, Eye } from 'lucide-react';

const ResumeBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    education: '',
    experience: '',
    template_style: 'modern',
    is_public: false
  });
  const [autoSummary, setAutoSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (id && id !== 'new') {
      fetchResume();
    }
  }, [id]);

  const fetchResume = async () => {
    try {
      const response = await resumeAPI.getById(id);
      setFormData(response.data);
      setAutoSummary(response.data.auto_generated_summary || '');
    } catch (error) {
      console.error('Error fetching resume:', error);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleGenerateSummary = async () => {
    if (!id || id === 'new') {
      alert('Please save the resume first before generating a summary');
      return;
    }

    setGenerating(true);
    try {
      const response = await resumeAPI.generateSummary(id);
      setAutoSummary(response.data.summary);
      alert('Summary generated successfully!');
    } catch (error) {
      console.error('Error generating summary:', error);
      alert('Failed to generate summary');
    } finally {
      setGenerating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (id && id !== 'new') {
        await resumeAPI.update(id, formData);
        alert('Resume updated successfully!');
      } else {
        const response = await resumeAPI.create(formData, user.id);
        alert('Resume created successfully!');
        navigate(`/resume/${response.data.id}`);
      }
    } catch (error) {
      console.error('Error saving resume:', error);
      alert('Failed to save resume');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {id === 'new' ? 'Create New Resume' : 'Edit Resume'}
          </h1>
          <p className="text-gray-600">Build your professional resume with AI assistance</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resume Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Software Developer Resume"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Professional Summary
                </label>
                <textarea
                  name="summary"
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Write a brief summary about yourself..."
                  value={formData.summary}
                  onChange={handleChange}
                />
                {autoSummary && (
                  <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm font-medium text-blue-900 mb-1">AI Generated Summary:</p>
                    <p className="text-sm text-blue-800">{autoSummary}</p>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, summary: autoSummary })}
                      className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Use this summary
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Education
                </label>
                <textarea
                  name="education"
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your education details..."
                  value={formData.education}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Experience
                </label>
                <textarea
                  name="experience"
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your work experience..."
                  value={formData.experience}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Template Style
                </label>
                <select
                  name="template_style"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.template_style}
                  onChange={handleChange}
                >
                  <option value="modern">Modern</option>
                  <option value="classic">Classic</option>
                  <option value="minimalist">Minimalist</option>
                  <option value="creative">Creative</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="is_public"
                  id="is_public"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  checked={formData.is_public}
                  onChange={handleChange}
                />
                <label htmlFor="is_public" className="ml-2 block text-sm text-gray-700">
                  Make this resume public
                </label>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <Save className="h-5 w-5" />
                  <span>{loading ? 'Saving...' : 'Save Resume'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleGenerateSummary}
                  disabled={generating || id === 'new'}
                  className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <Sparkles className="h-5 w-5" />
                  <span>{generating ? 'Generating...' : 'AI Summary'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Preview Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Preview</h2>
              <Eye className="h-6 w-6 text-gray-600" />
            </div>

            <div className="prose max-w-none">
              <div className="border-b border-gray-200 pb-4 mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-1">{user?.full_name}</h1>
                {user?.email && <p className="text-gray-600">{user.email}</p>}
                {user?.phone && <p className="text-gray-600">{user.phone}</p>}
                {user?.location && <p className="text-gray-600">{user.location}</p>}
              </div>

              {formData.summary && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Professional Summary</h2>
                  <p className="text-gray-700 whitespace-pre-wrap">{formData.summary}</p>
                </div>
              )}

              {formData.education && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Education</h2>
                  <p className="text-gray-700 whitespace-pre-wrap">{formData.education}</p>
                </div>
              )}

              {formData.experience && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Experience</h2>
                  <p className="text-gray-700 whitespace-pre-wrap">{formData.experience}</p>
                </div>
              )}

              {!formData.summary && !formData.education && !formData.experience && (
                <div className="text-center py-12">
                  <p className="text-gray-400">Start filling out the form to see a preview</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
