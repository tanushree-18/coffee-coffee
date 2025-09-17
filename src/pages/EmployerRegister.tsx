import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { Building2, Phone, Mail, MapPin, User, FileText, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceButton } from '../components/VoiceButton';
import { VoiceUtils } from '../utils/voice';
import { Employer } from '../types';

export const EmployerRegister: React.FC = () => {
  const { dispatch, state } = useApp();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    address: '',
    phone: '',
    email: '',
    gstNumber: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleVoiceInput = (field: string, text: string) => {
    setFormData(prev => ({ ...prev, [field]: text }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.businessName.trim()) newErrors.businessName = 'Business name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      if (state.isVoiceEnabled) {
        VoiceUtils.speak('Please fill all required fields correctly', state.currentLanguage);
      }
      return;
    }

    const employer: Employer = {
      id: uuidv4(),
      ...formData,
      kycStatus: 'verified', // Mock verification
      registrationDate: new Date()
    };

    dispatch({ type: 'ADD_EMPLOYER', payload: employer });
    dispatch({ type: 'SET_CURRENT_USER', payload: { type: 'employer', data: employer } });

    if (state.isVoiceEnabled) {
      await VoiceUtils.speak(
        `Registration successful! Your Employer ID is ${employer.id.slice(0, 8)}. Taking you to the job posting portal.`,
        state.currentLanguage
      );
    }

    navigate('/employer/jobs');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-full inline-block mb-4">
              <Building2 className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Employer Registration</h1>
            <p className="text-gray-600">Register your business to start hiring workers</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <label htmlFor="name" className="flex items-center text-sm font-semibold text-gray-700">
                <User className="w-4 h-4 mr-2" />
                Full Name *
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full name"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('name', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14"
                />
              </div>
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            {/* Business Name Field */}
            <div className="space-y-2">
              <label htmlFor="businessName" className="flex items-center text-sm font-semibold text-gray-700">
                <Building2 className="w-4 h-4 mr-2" />
                Business Name *
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.businessName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your business name"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('businessName', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14"
                />
              </div>
              {errors.businessName && <p className="text-red-500 text-sm">{errors.businessName}</p>}
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
              <label htmlFor="phone" className="flex items-center text-sm font-semibold text-gray-700">
                <Phone className="w-4 h-4 mr-2" />
                Phone Number *
              </label>
              <div className="flex space-x-2">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter 10-digit mobile number"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('phone', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14"
                />
              </div>
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="flex items-center text-sm font-semibold text-gray-700">
                <Mail className="w-4 h-4 mr-2" />
                Email Address *
              </label>
              <div className="flex space-x-2">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your email address"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('email', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            {/* Address Field */}
            <div className="space-y-2">
              <label htmlFor="address" className="flex items-center text-sm font-semibold text-gray-700">
                <MapPin className="w-4 h-4 mr-2" />
                Business Address *
              </label>
              <div className="flex space-x-2">
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                    errors.address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter complete business address"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('address', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14"
                />
              </div>
              {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
            </div>

            {/* GST Number (Optional) */}
            <div className="space-y-2">
              <label htmlFor="gstNumber" className="flex items-center text-sm font-semibold text-gray-700">
                <CreditCard className="w-4 h-4 mr-2" />
                GST Number (Optional)
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  id="gstNumber"
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleChange}
                  className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter GST number if applicable"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('gstNumber', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14"
                />
              </div>
            </div>

            {/* Mock Verification Status */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 text-green-600 p-2 rounded-full">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">KYC & Verification</h3>
                  <p className="text-green-600 text-sm">Documents will be automatically verified upon registration</p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-colors"
            >
              Register as Employer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};