import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { User, Phone, Mail, MapPin, Settings, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceButton } from '../components/VoiceButton';
import { VoiceUtils } from '../utils/voice';
import { Employee } from '../types';

export const EmployeeRegister: React.FC = () => {
  const { dispatch, state } = useApp();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: ''
  });

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableSkills = [
    'Driving', 'Delivery', 'Sales', 'Customer Service', 'Cleaning', 'Cooking',
    'Childcare', 'Security', 'Manufacturing', 'Assembly', 'Construction',
    'Painting', 'Electrical Work', 'Plumbing', 'Gardening', 'Reception',
    'Data Entry', 'Computer Skills', 'Photography', 'Event Management'
  ];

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

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (selectedSkills.length === 0) newErrors.skills = 'Please select at least one skill';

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

    const employee: Employee = {
      id: uuidv4(),
      ...formData,
      skills: selectedSkills,
      registrationDate: new Date()
    };

    dispatch({ type: 'ADD_EMPLOYEE', payload: employee });
    dispatch({ type: 'SET_CURRENT_USER', payload: { type: 'employee', data: employee } });

    if (state.isVoiceEnabled) {
      await VoiceUtils.speak(
        `Registration successful! Your Employee ID is ${employee.id.slice(0, 8)}. Taking you to available jobs.`,
        state.currentLanguage
      );
    }

    navigate('/employee/jobs');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="bg-green-100 text-green-600 p-4 rounded-full inline-block mb-4">
              <User className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Employee Registration</h1>
            <p className="text-gray-600">Register to find jobs that match your skills</p>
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
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full name"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('name', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14 bg-green-600 hover:bg-green-700"
                />
              </div>
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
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
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter 10-digit mobile number"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('phone', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14 bg-green-600 hover:bg-green-700"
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
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your email address"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('email', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14 bg-green-600 hover:bg-green-700"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            {/* Address Field */}
            <div className="space-y-2">
              <label htmlFor="address" className="flex items-center text-sm font-semibold text-gray-700">
                <MapPin className="w-4 h-4 mr-2" />
                Address *
              </label>
              <div className="flex space-x-2">
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className={`flex-1 p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none ${
                    errors.address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your complete address"
                />
                <VoiceButton
                  onVoiceInput={(text) => handleVoiceInput('address', text)}
                  language={state.currentLanguage}
                  className="h-14 w-14 bg-green-600 hover:bg-green-700"
                />
              </div>
              {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
            </div>

            {/* Skills Selection */}
            <div className="space-y-4">
              <label className="flex items-center text-sm font-semibold text-gray-700">
                <Settings className="w-4 h-4 mr-2" />
                Select Your Skills * ({selectedSkills.length} selected)
              </label>
              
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
              
              {errors.skills && <p className="text-red-500 text-sm">{errors.skills}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-colors"
            >
              Register as Employee
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};