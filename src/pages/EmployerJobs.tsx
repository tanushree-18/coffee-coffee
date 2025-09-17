import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Briefcase, MapPin, Calendar, DollarSign, Edit3, Trash2 } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceButton } from '../components/VoiceButton';
import { VoiceUtils } from '../utils/voice';
import { Job } from '../types';

export const EmployerJobs: React.FC = () => {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dateTime: '',
    address: '',
    payAmount: '',
    payType: 'per-day' as 'per-day' | 'per-month' | 'per-hour' | 'fixed'
  });

  const currentEmployer = state.currentUser?.type === 'employer' ? state.currentUser.data : null;
  const employerJobs = state.jobs.filter(job => job.employerId === currentEmployer?.id);

  const toggleDomain = (domainId: string) => {
    setSelectedDomains(prev => 
      prev.includes(domainId) 
        ? prev.filter(d => d !== domainId)
        : [...prev, domainId]
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleVoiceInput = (field: string, text: string) => {
    setFormData(prev => ({ ...prev, [field]: text }));
  };

  const handleCreateJob = () => {
    if (selectedDomains.length === 0) {
      if (state.isVoiceEnabled) {
        VoiceUtils.speak('Please select at least one job domain first', state.currentLanguage);
      }
      return;
    }
    setShowJobForm(true);
    setEditingJob(null);
    setFormData({
      title: '',
      description: '',
      dateTime: '',
      address: '',
      payAmount: '',
      payType: 'per-day'
    });
  };

  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setShowJobForm(true);
    setFormData({
      title: job.title,
      description: job.description,
      dateTime: job.dateTime,
      address: job.address,
      payAmount: job.payAmount.toString(),
      payType: job.payType
    });
  };

  const handleDeleteJob = async (jobId: string) => {
    if (confirm('Are you sure you want to delete this job?')) {
      dispatch({ type: 'DELETE_JOB', payload: jobId });
      if (state.isVoiceEnabled) {
        await VoiceUtils.speak('Job deleted successfully', state.currentLanguage);
      }
    }
  };

  const handleSubmitJob = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.address || !formData.payAmount) {
      if (state.isVoiceEnabled) {
        VoiceUtils.speak('Please fill all required fields', state.currentLanguage);
      }
      return;
    }

    if (editingJob) {
      const updatedJob: Job = {
        ...editingJob,
        title: formData.title,
        description: formData.description,
        dateTime: formData.dateTime,
        address: formData.address,
        payAmount: parseFloat(formData.payAmount),
        payType: formData.payType
      };
      dispatch({ type: 'UPDATE_JOB', payload: updatedJob });
      if (state.isVoiceEnabled) {
        await VoiceUtils.speak('Job updated successfully', state.currentLanguage);
      }
    } else {
      for (const domainId of selectedDomains) {
        const domain = state.domains.find(d => d.id === domainId);
        if (domain) {
          const job: Job = {
            id: uuidv4(),
            employerId: currentEmployer!.id,
            domain: domain.name,
            title: formData.title,
            description: formData.description,
            dateTime: formData.dateTime,
            address: formData.address,
            payAmount: parseFloat(formData.payAmount),
            payType: formData.payType,
            status: 'open',
            createdAt: new Date()
          };
          dispatch({ type: 'ADD_JOB', payload: job });
        }
      }
      if (state.isVoiceEnabled) {
        await VoiceUtils.speak('Job posted successfully', state.currentLanguage);
      }
    }

    setShowJobForm(false);
    setEditingJob(null);
  };

  const getIconComponent = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent className="w-8 h-8" /> : <Briefcase className="w-8 h-8" />;
  };

  if (showJobForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="bg-blue-100 text-blue-600 p-4 rounded-full inline-block mb-4">
                <Plus className="w-12 h-12" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {editingJob ? 'Edit Job' : 'Create New Job'}
              </h1>
              <p className="text-gray-600">Fill in the job details below</p>
            </div>

            <form onSubmit={handleSubmitJob} className="space-y-6">
              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Job Title *
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter job title"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('title', text)}
                    language={state.currentLanguage}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700">
                  <Edit3 className="w-4 h-4 mr-2" />
                  Job Description
                </label>
                <div className="flex space-x-2">
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Describe the job requirements and responsibilities"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('description', text)}
                    language={state.currentLanguage}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-semibold text-gray-700">
                    <Calendar className="w-4 h-4 mr-2" />
                    Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    name="dateTime"
                    value={formData.dateTime}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center text-sm font-semibold text-gray-700">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Pay Type
                  </label>
                  <select
                    name="payType"
                    value={formData.payType}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="per-day">Per Day</option>
                    <option value="per-month">Per Month</option>
                    <option value="per-hour">Per Hour</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Pay Amount (₹) *
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    name="payAmount"
                    value={formData.payAmount}
                    onChange={handleChange}
                    required
                    min="0"
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter amount"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('payAmount', text)}
                    language={state.currentLanguage}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700">
                  <MapPin className="w-4 h-4 mr-2" />
                  Job Location *
                </label>
                <div className="flex space-x-2">
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Enter complete address where work will be done"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('address', text)}
                    language={state.currentLanguage}
                  />
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  {editingJob ? 'Update Job' : 'Post Job'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowJobForm(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-4 px-6 rounded-xl text-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Job Posting Portal</h1>
          <p className="text-gray-600">Select job domains and create job postings</p>
        </div>

        {/* Domain Selection */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Select Job Domains</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {state.domains.map((domain) => (
              <button
                key={domain.id}
                onClick={() => toggleDomain(domain.id)}
                className={`p-6 rounded-xl border-2 transition-all ${
                  selectedDomains.includes(domain.id)
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                }`}
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className={`p-3 rounded-full ${
                    selectedDomains.includes(domain.id) ? 'bg-blue-200' : 'bg-gray-100'
                  }`}>
                    {getIconComponent(domain.icon)}
                  </div>
                  <span className="font-semibold">{domain.name}</span>
                </div>
              </button>
            ))}
          </div>
          
          {selectedDomains.length > 0 && (
            <button
              onClick={handleCreateJob}
              className="mt-6 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Plus className="w-6 h-6" />
              <span>Create Job</span>
            </button>
          )}
        </div>

        {/* Existing Jobs */}
        {employerJobs.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Posted Jobs</h2>
            <div className="grid gap-6">
              {employerJobs.map((job) => (
                <div key={job.id} className="border border-gray-200 rounded-xl p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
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
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{job.title}</h3>
                      {job.description && (
                        <p className="text-gray-600 mb-3">{job.description}</p>
                      )}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        {job.dateTime && (
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(job.dateTime).toLocaleDateString()}</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>₹{job.payAmount} {job.payType.replace('-', ' ')}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.address.substring(0, 50)}...</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => handleEditJob(job)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit3 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};