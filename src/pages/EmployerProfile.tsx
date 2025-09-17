import React, { useState } from 'react';
import { User, Building2, Phone, Mail, MapPin, Save, Edit3, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceButton } from '../components/VoiceButton';
import { VoiceUtils } from '../utils/voice';
import { Employer } from '../types';

export const EmployerProfile: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  
  const currentEmployer = state.currentUser?.type === 'employer' ? state.currentUser.data as Employer : null;
  
  const [formData, setFormData] = useState({
    name: currentEmployer?.name || '',
    businessName: currentEmployer?.businessName || '',
    address: currentEmployer?.address || '',
    phone: currentEmployer?.phone || '',
    email: currentEmployer?.email || '',
    gstNumber: currentEmployer?.gstNumber || ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleVoiceInput = (field: string, text: string) => {
    setFormData(prev => ({ ...prev, [field]: text }));
  };

  const handleSave = async () => {
    if (!currentEmployer) return;
    
    const updatedEmployer: Employer = {
      ...currentEmployer,
      ...formData
    };
    
    dispatch({ type: 'UPDATE_EMPLOYER', payload: updatedEmployer });
    setIsEditing(false);
    
    if (state.isVoiceEnabled) {
      await VoiceUtils.speak('Profile updated successfully', state.currentLanguage);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: currentEmployer?.name || '',
      businessName: currentEmployer?.businessName || '',
      address: currentEmployer?.address || '',
      phone: currentEmployer?.phone || '',
      email: currentEmployer?.email || '',
      gstNumber: currentEmployer?.gstNumber || ''
    });
    setIsEditing(false);
  };

  if (!currentEmployer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please log in as an employer to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-full inline-block mb-4">
              <Building2 className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Employer Profile</h1>
            <p className="text-gray-600">Manage your business information</p>
          </div>

          {/* Profile ID Card */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 mb-8">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold mb-2">{currentEmployer.businessName}</h2>
                <p className="text-blue-100 mb-4">{currentEmployer.name}</p>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${
                    currentEmployer.kycStatus === 'verified' ? 'bg-green-400' : 'bg-yellow-400'
                  }`}></div>
                  <span className="text-sm">
                    KYC {currentEmployer.kycStatus === 'verified' ? 'Verified' : 'Pending'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-blue-100 text-sm mb-1">Employer ID</p>
                <p className="font-mono text-lg">{currentEmployer.id.slice(0, 8)}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center mb-8">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Edit3 className="w-5 h-5" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <div className="flex space-x-4">
                <button
                  onClick={handleSave}
                  className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Profile Form */}
          <div className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <User className="w-4 h-4 mr-2" />
                Full Name
              </label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your full name"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('name', text)}
                    language={state.currentLanguage}
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployer.name}
                </div>
              )}
            </div>

            {/* Business Name Field */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <Building2 className="w-4 h-4 mr-2" />
                Business Name
              </label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your business name"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('businessName', text)}
                    language={state.currentLanguage}
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployer.businessName}
                </div>
              )}
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <Phone className="w-4 h-4 mr-2" />
                Phone Number
              </label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter phone number"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('phone', text)}
                    language={state.currentLanguage}
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployer.phone}
                </div>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <Mail className="w-4 h-4 mr-2" />
                Email Address
              </label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter email address"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('email', text)}
                    language={state.currentLanguage}
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployer.email}
                </div>
              )}
            </div>

            {/* Address Field */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <MapPin className="w-4 h-4 mr-2" />
                Business Address
              </label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={3}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Enter business address"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('address', text)}
                    language={state.currentLanguage}
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployer.address}
                </div>
              )}
            </div>

            {/* GST Number Field */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <CreditCard className="w-4 h-4 mr-2" />
                GST Number (Optional)
              </label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    name="gstNumber"
                    value={formData.gstNumber}
                    onChange={handleChange}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter GST number"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('gstNumber', text)}
                    language={state.currentLanguage}
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployer.gstNumber || 'Not provided'}
                </div>
              )}
            </div>
          </div>

          {/* Account Information */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Account Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Registration Date</p>
                <p className="font-medium text-gray-800">
                  {currentEmployer.registrationDate.toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Account Status</p>
                <p className="font-medium text-green-600">Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};