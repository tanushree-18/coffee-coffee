import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Employer, Employee, Job, JobApplication, JobDomain } from '../types';

interface AppState {
  currentUser: { type: 'employer' | 'employee'; data: Employer | Employee } | null;
  employers: Employer[];
  employees: Employee[];
  jobs: Job[];
  applications: JobApplication[];
  domains: JobDomain[];
  currentLanguage: string;
  isVoiceEnabled: boolean;
}

type AppAction =
  | { type: 'SET_CURRENT_USER'; payload: { type: 'employer' | 'employee'; data: Employer | Employee } }
  | { type: 'ADD_EMPLOYER'; payload: Employer }
  | { type: 'ADD_EMPLOYEE'; payload: Employee }
  | { type: 'UPDATE_EMPLOYER'; payload: Employer }
  | { type: 'UPDATE_EMPLOYEE'; payload: Employee }
  | { type: 'ADD_JOB'; payload: Job }
  | { type: 'UPDATE_JOB'; payload: Job }
  | { type: 'DELETE_JOB'; payload: string }
  | { type: 'ADD_APPLICATION'; payload: JobApplication }
  | { type: 'UPDATE_APPLICATION'; payload: JobApplication }
  | { type: 'SET_LANGUAGE'; payload: string }
  | { type: 'TOGGLE_VOICE'; payload: boolean }
  | { type: 'LOGOUT' };

const initialDomains: JobDomain[] = [
  { id: '1', name: 'Delivery', icon: 'Truck', skills: ['Driving', 'Navigation', 'Customer Service'] },
  { id: '2', name: 'Sales', icon: 'ShoppingBag', skills: ['Communication', 'Sales', 'Customer Service'] },
  { id: '3', name: 'Factory Work', icon: 'Factory', skills: ['Manufacturing', 'Assembly', 'Quality Control'] },
  { id: '4', name: 'Domestic Work', icon: 'Home', skills: ['Cleaning', 'Cooking', 'Childcare'] },
  { id: '5', name: 'Driver', icon: 'Car', skills: ['Driving', 'Navigation', 'Vehicle Maintenance'] },
  { id: '6', name: 'Security', icon: 'Shield', skills: ['Security', 'Surveillance', 'Emergency Response'] }
];

const initialState: AppState = {
  currentUser: null,
  employers: [],
  employees: [],
  jobs: [],
  applications: [],
  domains: initialDomains,
  currentLanguage: 'en',
  isVoiceEnabled: true
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload };
    case 'ADD_EMPLOYER':
      return { ...state, employers: [...state.employers, action.payload] };
    case 'ADD_EMPLOYEE':
      return { ...state, employees: [...state.employees, action.payload] };
    case 'UPDATE_EMPLOYER':
      return {
        ...state,
        employers: state.employers.map(emp => emp.id === action.payload.id ? action.payload : emp),
        currentUser: state.currentUser?.type === 'employer' && state.currentUser.data.id === action.payload.id 
          ? { ...state.currentUser, data: action.payload } 
          : state.currentUser
      };
    case 'UPDATE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.map(emp => emp.id === action.payload.id ? action.payload : emp),
        currentUser: state.currentUser?.type === 'employee' && state.currentUser.data.id === action.payload.id 
          ? { ...state.currentUser, data: action.payload } 
          : state.currentUser
      };
    case 'ADD_JOB':
      return { ...state, jobs: [...state.jobs, action.payload] };
    case 'UPDATE_JOB':
      return { ...state, jobs: state.jobs.map(job => job.id === action.payload.id ? action.payload : job) };
    case 'DELETE_JOB':
      return { ...state, jobs: state.jobs.filter(job => job.id !== action.payload) };
    case 'ADD_APPLICATION':
      return { ...state, applications: [...state.applications, action.payload] };
    case 'UPDATE_APPLICATION':
      return { ...state, applications: state.applications.map(app => app.id === action.payload.id ? action.payload : app) };
    case 'SET_LANGUAGE':
      return { ...state, currentLanguage: action.payload };
    case 'TOGGLE_VOICE':
      return { ...state, isVoiceEnabled: action.payload };
    case 'LOGOUT':
      return { ...state, currentUser: null };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({ state: initialState, dispatch: () => null });

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};