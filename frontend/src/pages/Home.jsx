import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Zap, Shield, BarChart, Sparkles, TrendingUp } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Zap className="h-12 w-12 text-blue-600" />,
      title: 'Auto-Generated Resumes',
      description: 'Your resume updates automatically as you complete projects, courses, and achievements.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Shield className="h-12 w-12 text-green-600" />,
      title: 'Verified Credentials',
      description: 'Link your achievements from internships, hackathons, and online courses for verification.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <BarChart className="h-12 w-12 text-purple-600" />,
      title: 'Smart Career Tracking',
      description: 'Track your professional growth with integrated analytics and skill progression.',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fadeIn">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">AI-Powered Resume Builder</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              Build Your Career Portfolio
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
                Automatically
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed">
              Connect your achievements from internships, courses, hackathons, and projects.
              <span className="block mt-2 font-semibold text-purple-600">Your professional resume builds itself in real-time.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Link
                to="/register"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-xl text-lg font-bold hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="bg-white text-gray-800 px-10 py-5 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-all duration-300 border-2 border-gray-200 hover:border-blue-400 transform hover:scale-105 shadow-md"
              >
                Login
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { value: '500+', label: 'Active Users' },
                { value: '1000+', label: 'Resumes Created' },
                { value: '99%', label: 'Satisfaction' }
              ].map((stat, index) => (
                <div key={index} className="text-center animate-slideInLeft" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="text-3xl font-bold text-purple-600 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Why Choose Resume Ecosystem?
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to build an impressive professional profile
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-hover animate-slideInRight border border-gray-100"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${feature.gradient} rounded-l-2xl`}></div>
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                <div className="mt-6 text-blue-600 font-semibold flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Four simple steps to your perfect resume
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              { 
                step: '1', 
                title: 'Create Your Profile', 
                description: 'Sign up and add your basic information in minutes.',
                icon: <CheckCircle className="h-6 w-6" />
              },
              { 
                step: '2', 
                title: 'Connect Your Activities', 
                description: 'Add projects, courses, internships, and achievements.',
                icon: <TrendingUp className="h-6 w-6" />
              },
              { 
                step: '3', 
                title: 'Auto-Generate Resume', 
                description: 'Our AI creates a professional summary based on your data.',
                icon: <Sparkles className="h-6 w-6" />
              },
              { 
                step: '4', 
                title: 'Customize & Share', 
                description: 'Edit your resume and share it with employers worldwide.',
                icon: <Zap className="h-6 w-6" />
              }
            ].map((item, index) => (
              <div 
                key={index} 
                className="flex items-start space-x-6 bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slideInLeft"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold shadow-lg">
                    {item.step}
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                    <div className="text-blue-600">{item.icon}</div>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-fadeIn">
            <h2 className="text-5xl font-bold text-white mb-6">
              Ready to Build Your Professional Resume?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of students and professionals building verified career portfolios.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center space-x-3 bg-white text-blue-600 px-10 py-5 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl group"
            >
              <span>Start Building Now</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="mt-6 text-blue-100 text-sm">
              ✨ No credit card required • Free forever
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
