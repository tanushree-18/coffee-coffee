import React, { useState } from 'react';
import { Briefcase, CheckCircle, Clock, XCircle, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EmployeeDashboard: React.FC = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState<'applied' | 'selected'>('applied');

  const currentEmployee = state.currentUser?.type === 'employee' ? state.currentUser.data : null;

  if (!currentEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please log in as an employee to view the dashboard.</p>
        </div>
      </div>
    );
  }

  const employeeApplications = state.applications.filter(app => app.employeeId === currentEmployee.id);
  
  const appliedJobs = employeeApplications.map(app => {
    const job = state.jobs.find(j => j.id === app.jobId);
    const employer = state.employers.find(emp => emp.id === app.employerId);
    return { application: app, job, employer };
  }).filter(item => item.job && item.employer);

  const selectedJobs = appliedJobs.filter(item => item.application.status === 'accepted');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-600';
      case 'rejected':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-yellow-100 text-yellow-600';
    }
  };

  const renderAppliedJobs = () => (
    <div className="space-y-6">
      {appliedJobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-100 text-gray-400 p-6 rounded-full inline-block mb-4">
            <Briefcase className="w-12 h-12" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No Applications Yet</h3>
          <p className="text-gray-600 mb-6">Start applying to jobs to see your applications here.</p>
          <a
            href="/employee/jobs"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Browse Jobs
          </a>
        </div>
      ) : (
        appliedJobs.map(({ application, job, employer }) => (
          <div key={application.id} className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    {job!.domain}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(application.status)}`}>
                    {getStatusIcon(application.status)}
                    <span>{application.status}</span>
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{job!.title}</h3>
                <p className="text-gray-600 mb-3">{employer!.businessName || employer!.name}</p>
                {job!.description && (
                  <p className="text-gray-600 text-sm mb-3">{job!.description}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Payment</p>
                <p className="font-semibold text-green-600">
                  ₹{job!.payAmount} {job!.payType.replace('-', ' ')}
                </p>
              </div>
              
              {job!.dateTime && (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Schedule</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(job!.dateTime).toLocaleDateString()}
                  </p>
                </div>
              )}
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Applied On</p>
                <p className="font-semibold text-gray-800">
                  {application.appliedAt.toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-500 mb-1">Job Location</p>
              <p className="text-gray-700">{job!.address}</p>
            </div>

            {application.status === 'accepted' && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-800 mb-1">Congratulations!</h4>
                    <p className="text-green-700 text-sm">
                      You have been selected for this job. Contact details: {employer!.phone}, {employer!.email}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {application.status === 'rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mt-4">
                <div className="flex items-start space-x-3">
                  <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-red-800 mb-1">Application Not Selected</h4>
                    <p className="text-red-700 text-sm">
                      Unfortunately, you were not selected for this position. Keep applying to other opportunities!
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );

  const renderSelectedJobs = () => (
    <div className="space-y-6">
      {selectedJobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-100 text-gray-400 p-6 rounded-full inline-block mb-4">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No Jobs Selected Yet</h3>
          <p className="text-gray-600">Jobs where you've been accepted will appear here.</p>
        </div>
      ) : (
        selectedJobs.map(({ application, job, employer }) => (
          <div key={application.id} className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    {job!.domain}
                  </span>
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Selected</span>
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{job!.title}</h3>
                <p className="text-gray-600 mb-3">{employer!.businessName || employer!.name}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Payment</p>
                  <p className="text-lg font-semibold text-green-600">
                    ₹{job!.payAmount} {job!.payType.replace('-', ' ')}
                  </p>
                </div>
                
                {job!.dateTime && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Work Schedule</p>
                    <p className="text-gray-800">
                      {new Date(job!.dateTime).toLocaleDateString()} at{' '}
                      {new Date(job!.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Employer Contact</p>
                  <div className="text-gray-800">
                    <p className="font-medium">{employer!.name}</p>
                    <p className="text-sm">{employer!.phone}</p>
                    <p className="text-sm">{employer!.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Work Location</p>
              <p className="text-gray-700">{job!.address}</p>
            </div>

            {job!.description && (
              <div className="border-t pt-4 mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Job Description</p>
                <p className="text-gray-700">{job!.description}</p>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="bg-green-100 text-green-600 p-4 rounded-full inline-block mb-4">
            <User className="w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Employee Dashboard</h1>
          <p className="text-gray-600">Welcome back, {currentEmployee.name}</p>
          <p className="text-sm text-gray-500">Employee ID: {currentEmployee.id.slice(0, 8)}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-full mr-4">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{appliedJobs.length}</h3>
                <p className="text-gray-600">Total Applications</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-green-100 text-green-600 p-3 rounded-full mr-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{selectedJobs.length}</h3>
                <p className="text-gray-600">Jobs Selected</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('applied')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                activeTab === 'applied' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Jobs Applied ({appliedJobs.length})
            </button>
            <button
              onClick={() => setActiveTab('selected')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                activeTab === 'selected' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Jobs Selected ({selectedJobs.length})
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'applied' && renderAppliedJobs()}
        {activeTab === 'selected' && renderSelectedJobs()}
      </div>
    </div>
  );
};