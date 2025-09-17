import React, { useMemo } from 'react';
import { MapPin, Calendar, DollarSign, User, CheckCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useApp } from '../context/AppContext';
import { VoiceUtils } from '../utils/voice';
import { JobApplication } from '../types';

export const EmployeeJobs: React.FC = () => {
  const { state, dispatch } = useApp();
  
  const currentEmployee = state.currentUser?.type === 'employee' ? state.currentUser.data : null;
  
  const availableJobs = useMemo(() => {
    if (!currentEmployee) return [];
    
    return state.jobs.filter(job => {
      // Filter jobs based on employee skills
      const jobDomain = state.domains.find(d => d.name === job.domain);
      if (!jobDomain) return false;
      
      // Check if employee has any relevant skills for this job domain
      const hasRelevantSkills = jobDomain.skills.some(skill => 
        currentEmployee.skills.includes(skill)
      );
      
      // Only show open jobs that employee hasn't already applied to
      const hasApplied = state.applications.some(app => 
        app.jobId === job.id && app.employeeId === currentEmployee.id
      );
      
      return job.status === 'open' && hasRelevantSkills && !hasApplied;
    });
  }, [state.jobs, state.domains, state.applications, currentEmployee]);

  const appliedJobs = useMemo(() => {
    if (!currentEmployee) return [];
    return state.applications
      .filter(app => app.employeeId === currentEmployee.id)
      .map(app => state.jobs.find(job => job.id === app.jobId))
      .filter(Boolean);
  }, [state.applications, state.jobs, currentEmployee]);

  const handleApply = async (jobId: string) => {
    if (!currentEmployee) return;

    const job = state.jobs.find(j => j.id === jobId);
    if (!job) return;

    const application: JobApplication = {
      id: uuidv4(),
      jobId: jobId,
      employeeId: currentEmployee.id,
      employerId: job.employerId,
      status: 'applied',
      appliedAt: new Date()
    };

    dispatch({ type: 'ADD_APPLICATION', payload: application });

    if (state.isVoiceEnabled) {
      await VoiceUtils.speak(
        `Application submitted successfully for ${job.title}. The employer will review your application.`,
        state.currentLanguage
      );
    }
  };

  const getEmployerName = (employerId: string) => {
    const employer = state.employers.find(emp => emp.id === employerId);
    return employer?.businessName || employer?.name || 'Unknown Employer';
  };

  if (!currentEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please log in to view available jobs.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Available Jobs</h1>
          <p className="text-gray-600">Jobs matching your skills: {currentEmployee.skills.join(', ')}</p>
        </div>

        {availableJobs.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="bg-yellow-100 text-yellow-600 p-4 rounded-full inline-block mb-4">
              <User className="w-12 h-12" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">No Jobs Available</h2>
            <p className="text-gray-600 mb-6">
              No jobs currently match your skills. Consider adding more skills to your profile to see more opportunities.
            </p>
            <button
              onClick={() => window.location.href = '/employee/profile'}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Update Skills
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {availableJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                        {job.domain}
                      </span>
                      <span className="text-gray-500 text-sm">
                        by {getEmployerName(job.employerId)}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{job.title}</h3>
                    {job.description && (
                      <p className="text-gray-600 mb-4">{job.description}</p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {job.dateTime && (
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-500">Date & Time</p>
                        <p className="font-medium">
                          {new Date(job.dateTime).toLocaleDateString()} at{' '}
                          {new Date(job.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2 text-gray-600">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm text-gray-500">Payment</p>
                      <p className="font-medium text-green-600">
                        ₹{job.payAmount} {job.payType.replace('-', ' ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 text-gray-600">
                    <MapPin className="w-5 h-5 text-red-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium text-sm">{job.address}</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    Posted on {job.createdAt.toLocaleDateString()}
                  </div>
                  <button
                    onClick={() => handleApply(job.id)}
                    className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center space-x-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>Apply Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {appliedJobs.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Recently Applied Jobs</h2>
            <div className="grid gap-4">
              {appliedJobs.slice(0, 3).map((job) => {
                if (!job) return null;
                const application = state.applications.find(app => 
                  app.jobId === job.id && app.employeeId === currentEmployee.id
                );
                
                return (
                  <div key={job.id} className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-800">{job.title}</h4>
                        <p className="text-sm text-gray-600">{getEmployerName(job.employerId)}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          application?.status === 'accepted' 
                            ? 'bg-green-100 text-green-600'
                            : application?.status === 'rejected'
                            ? 'bg-red-100 text-red-600'
                            : 'bg-yellow-100 text-yellow-600'
                        }`}>
                          {application?.status || 'pending'}
                        </span>
                        <p className="text-sm text-gray-500 mt-1">
                          Applied {application?.appliedAt.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};