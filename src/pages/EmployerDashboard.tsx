import React, { useState } from 'react';
import { Users, Briefcase, CheckCircle, XCircle, Eye, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceUtils } from '../utils/voice';

export const EmployerDashboard: React.FC = () => {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<'applications' | 'jobs' | 'employees'>('applications');

  const currentEmployer = state.currentUser?.type === 'employer' ? state.currentUser.data : null;

  if (!currentEmployer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please log in as an employer to view the dashboard.</p>
        </div>
      </div>
    );
  }

  const employerJobs = state.jobs.filter(job => job.employerId === currentEmployer.id);
  const applications = state.applications.filter(app => app.employerId === currentEmployer.id);
  
  // Group applications by domain and job
  const applicationsByDomain = applications.reduce((acc, app) => {
    const job = state.jobs.find(j => j.id === app.jobId);
    if (job) {
      if (!acc[job.domain]) {
        acc[job.domain] = {};
      }
      if (!acc[job.domain][job.id]) {
        acc[job.domain][job.id] = {
          job,
          applications: []
        };
      }
      acc[job.domain][job.id].applications.push(app);
    }
    return acc;
  }, {} as Record<string, Record<string, { job: any; applications: any[] }>>);

  const acceptedEmployees = applications
    .filter(app => app.status === 'accepted')
    .map(app => {
      const employee = state.employees.find(emp => emp.id === app.employeeId);
      const job = state.jobs.find(j => j.id === app.jobId);
      return { employee, job, application: app };
    })
    .filter(item => item.employee && item.job);

  const getEmployee = (employeeId: string) => {
    return state.employees.find(emp => emp.id === employeeId);
  };

  const handleApplicationAction = async (applicationId: string, action: 'accepted' | 'rejected') => {
    const application = applications.find(app => app.id === applicationId);
    if (!application) return;

    const updatedApplication = { ...application, status: action };
    dispatch({ type: 'UPDATE_APPLICATION', payload: updatedApplication });

    if (state.isVoiceEnabled) {
      const employee = getEmployee(application.employeeId);
      const job = state.jobs.find(j => j.id === application.jobId);
      await VoiceUtils.speak(
        `Application from ${employee?.name} for ${job?.title} has been ${action}`,
        state.currentLanguage
      );
    }
  };

  const renderApplications = () => (
    <div className="space-y-8">
      {Object.keys(applicationsByDomain).length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-100 text-gray-400 p-6 rounded-full inline-block mb-4">
            <FileText className="w-12 h-12" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No Applications Yet</h3>
          <p className="text-gray-600">Applications will appear here once candidates apply to your jobs.</p>
        </div>
      ) : (
        Object.entries(applicationsByDomain).map(([domain, jobs]) => (
          <div key={domain} className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <Briefcase className="w-6 h-6 mr-2 text-blue-600" />
              {domain}
            </h3>
            
            {Object.entries(jobs).map(([jobId, { job, applications: jobApps }]) => (
              <div key={jobId} className="mb-8 last:mb-0">
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">{job.title}</h4>
                  <p className="text-sm text-gray-600">{job.address}</p>
                  <p className="text-sm text-gray-500">₹{job.payAmount} {job.payType.replace('-', ' ')}</p>
                </div>
                
                <div className="space-y-4">
                  {jobApps.map((app) => {
                    const employee = getEmployee(app.employeeId);
                    if (!employee) return null;
                    
                    return (
                      <div key={app.id} className="border border-gray-200 rounded-xl p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-800 mb-1">{employee.name}</h5>
                            <p className="text-sm text-gray-600 mb-2">{employee.email} • {employee.phone}</p>
                            <p className="text-sm text-gray-500 mb-3">{employee.address}</p>
                            
                            <div className="mb-3">
                              <h6 className="text-sm font-medium text-gray-700 mb-1">Skills:</h6>
                              <div className="flex flex-wrap gap-2">
                                {employee.skills.map((skill, index) => (
                                  <span key={index} className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                            
                            <p className="text-xs text-gray-400">
                              Applied on {app.appliedAt.toLocaleDateString()}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2 ml-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              app.status === 'accepted' 
                                ? 'bg-green-100 text-green-600'
                                : app.status === 'rejected'
                                ? 'bg-red-100 text-red-600'
                                : 'bg-yellow-100 text-yellow-600'
                            }`}>
                              {app.status}
                            </span>
                            
                            {app.status === 'applied' && (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleApplicationAction(app.id, 'accepted')}
                                  className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                  title="Accept Application"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleApplicationAction(app.id, 'rejected')}
                                  className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                  title="Reject Application"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );

  const renderJobs = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">Your Job Postings</h3>
      
      {employerJobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-100 text-gray-400 p-6 rounded-full inline-block mb-4">
            <Briefcase className="w-12 h-12" />
          </div>
          <h4 className="text-lg font-semibold text-gray-800 mb-2">No Jobs Posted</h4>
          <p className="text-gray-600">Create your first job posting to start receiving applications.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {employerJobs.map((job) => (
            <div key={job.id} className="border border-gray-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                      {job.domain}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      job.status === 'open' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">{job.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">₹{job.payAmount} {job.payType.replace('-', ' ')}</p>
                  <p className="text-xs text-gray-500">Posted on {job.createdAt.toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">
                    Applications: {applications.filter(app => app.jobId === job.id).length}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderEmployees = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">Hired Employees</h3>
      
      {acceptedEmployees.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-100 text-gray-400 p-6 rounded-full inline-block mb-4">
            <Users className="w-12 h-12" />
          </div>
          <h4 className="text-lg font-semibold text-gray-800 mb-2">No Employees Hired</h4>
          <p className="text-gray-600">Accepted applications will show here as hired employees.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {acceptedEmployees.map(({ employee, job, application }) => (
            <div key={application.id} className="border border-gray-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 mb-1">{employee.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{employee.email} • {employee.phone}</p>
                  <p className="text-sm text-blue-600 font-medium mb-2">Job: {job.title}</p>
                  <p className="text-sm text-gray-500">{employee.address}</p>
                  
                  <div className="mt-3">
                    <h6 className="text-sm font-medium text-gray-700 mb-1">Skills:</h6>
                    <div className="flex flex-wrap gap-2">
                      {employee.skills.map((skill, index) => (
                        <span key={index} className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="text-right ml-4">
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                    Hired
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    Since {application.appliedAt.toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Employer Dashboard</h1>
          <p className="text-gray-600">Welcome back, {currentEmployer.name}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-full mr-4">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{employerJobs.length}</h3>
                <p className="text-gray-600">Active Jobs</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full mr-4">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{applications.length}</h3>
                <p className="text-gray-600">Total Applications</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-green-100 text-green-600 p-3 rounded-full mr-4">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{acceptedEmployees.length}</h3>
                <p className="text-gray-600">Hired Employees</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('applications')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                activeTab === 'applications' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Applications Received
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                activeTab === 'jobs' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Manage Jobs
            </button>
            <button
              onClick={() => setActiveTab('employees')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                activeTab === 'employees' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Employee Records
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'applications' && renderApplications()}
        {activeTab === 'jobs' && renderJobs()}
        {activeTab === 'employees' && renderEmployees()}
      </div>
    </div>
  );
};