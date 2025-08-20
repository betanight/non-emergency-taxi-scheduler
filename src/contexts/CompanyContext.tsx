import React, { createContext, useContext, useState, useEffect } from 'react';
import { Company } from '../types';

interface CompanyContextType {
  currentCompany: Company | null;
  setCurrentCompany: (company: Company | null) => void;
  loading: boolean;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export function useCompany() {
  const context = useContext(CompanyContext);
  if (context === undefined) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
}

export function CompanyProvider({ children }: { children: React.ReactNode }) {
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch company data based on the authenticated user
    // For now, we'll use mock data
    const mockCompany: Company = {
      id: 'company-1',
      name: 'General Hospital Network',
      address: '123 Healthcare Blvd, Medical City, MC 12345',
      phone: '(555) 123-4567',
      email: 'info@generalhospital.com',
      logo: '/logo.png',
      primaryColor: '#3B82F6',
      subscriptionPlan: 'premium',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setCurrentCompany(mockCompany);
    setLoading(false);
  }, []);

  const value = {
    currentCompany,
    setCurrentCompany,
    loading
  };

  return (
    <CompanyContext.Provider value={value}>
      {!loading && children}
    </CompanyContext.Provider>
  );
}
