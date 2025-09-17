import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, Save, Edit3, Settings, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceButton } from '../components/VoiceButton';
import { VoiceUtils } from '../utils/voice';
import { Employee } from '../types';

export const EmployeeProfile: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  
  const currentEmployee = state.currentUser?.type === 'employee' ? state.currentUser.data as Employee : null;
  
  const [formData, setFormData] = useState({
    name: currentEmployee?.name || '',
    address: currentEmployee?.address || '',
    phone: currentEmployee?.phone || '',
    email: currentEmployee?.email || ''
  });

  const [selectedSkills, setSelectedSkills] = useState<string[]>(currentEmployee?.skills || []);

  const availableSkills = [
    'Driving', 'Delivery', 'Sales', 'Customer Service', 'Cleaning', 'Cooking',
    'Childcare', 'Security', 'Manufacturing', 'Assembly', 'Construction',
    'Painting', 'Electrical Work', 'Plumbing', 'Gardening', 'Reception',
    'Data Entry', 'Computer Skills', 'Photography', 'Event Management'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleVoiceInput = (field: string, text: string) => {
    setFormData(prev => ({ ...prev, [field]: text }));
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleSave = async () => {
    if (!currentEmployee) return;
    
    const updatedEmployee: Employee = {
      ...currentEmployee,
      ...formData,
      skills: selectedSkills
    };
    
    dispatch({ type: 'UPDATE_EMPLOYEE', payload: updatedEmployee });
    setIsEditing(false);
    
    if (state.isVoiceEnabled) {
      await VoiceUtils.speak('Profile updated successfully', state.currentLanguage);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: currentEmployee?.name || '',
      address: currentEmployee?.address || '',
      phone: currentEmployee?.phone || '',
      email: currentEmployee?.email || ''
    });
    setSelectedSkills(currentEmployee?.skills || []);
    setIsEditing(false);
  };

  if (!currentEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please log in as an employee to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="bg-green-100 text-green-600 p-4 rounded-full inline-block mb-4">
              <User className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Employee Profile</h1>
            <p className="text-gray-600">Manage your personal information and skills</p>
          </div>

          {/* Profile ID Card */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-6 mb-8">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold mb-2">{currentEmployee.name}</h2>
                <p className="text-green-100 mb-4">{currentEmployee.skills.join(', ')}</p>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">Verified Profile</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-100 text-sm mb-1">Employee ID</p>
                <p className="font-mono text-lg">{currentEmployee.id.slice(0, 8)}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center mb-8">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Edit3 className="w-5 h-5" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <div className="flex space-x-4">
                <button
                  onClick={handleSave}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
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
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter your full name"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('name', text)}
                    language={state.currentLanguage}
                    className="bg-green-600 hover:bg-green-700"
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployee.name}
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
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter phone number"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('phone', text)}
                    language={state.currentLanguage}
                    className="bg-green-600 hover:bg-green-700"
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployee.phone}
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
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter email address"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('email', text)}
                    language={state.currentLanguage}
                    className="bg-green-600 hover:bg-green-700"
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployee.email}
                </div>
              )}
            </div>

            {/* Address Field */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <MapPin className="w-4 h-4 mr-2" />
                Address
              </label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={3}
                    className="flex-1 p-4 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                    placeholder="Enter your address"
                  />
                  <VoiceButton
                    onVoiceInput={(text) => handleVoiceInput('address', text)}
                    language={state.currentLanguage}
                    className="bg-green-600 hover:bg-green-700"
                  />
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-xl text-lg">
                  {currentEmployee.address}
                </div>
              )}
            </div>

            {/* Skills Section */}
            <div className="space-y-4">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <Settings className="w-4 h-4 mr-2" />
                Your Skills ({isEditing ? selectedSkills.length : currentEmployee.skills.length} selected)
              </label>
              
              {isEditing ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {availableSkills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        selectedSkills.includes(skill)
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-green-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {selectedSkills.includes(skill) && <CheckCircle className="w-4 h-4" />}
                        <span>{skill}</span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {currentEmployee.skills.map((skill, index) => (
                    <span key={index} className="bg-green-100 text-green-600 px-3 py-2 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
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
                  {currentEmployee.registrationDate.toLocaleDateString()}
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