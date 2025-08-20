export interface Company {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: string;
  primaryColor?: string;
  subscriptionPlan?: 'basic' | 'premium' | 'enterprise';
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'patient' | 'staff' | 'admin';
  companyId: string; // Changed from hospitalId to companyId
  createdAt: Date;
}

export interface Hospital {
  id: string;
  companyId: string; // Add company association
  name: string;
  address: string;
  phone: string;
  email: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TripRequest {
  id: string;
  companyId: string; // Add company association
  patientId: string;
  patientName: string;
  hospitalId: string;
  destination: string;
  destinationAddress: string;
  departureTime: Date;
  expectedReturnTime: Date;
  returnTimeRange: {
    start: Date;
    end: Date;
  };
  status: 'pending' | 'approved' | 'in-progress' | 'completed' | 'cancelled';
  specialNeeds: string[];
  notes: string;
  createdAt: Date;
  updatedAt: Date;
  assignedDriver?: string;
  actualDepartureTime?: Date;
  actualReturnTime?: Date;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicleInfo: {
    make: string;
    model: string;
    year: string;
    licensePlate: string;
  };
  isAvailable: boolean;
  currentLocation?: string;
}

export interface TripLog {
  id: string;
  tripId: string;
  action: string;
  timestamp: Date;
  userId: string;
  details: Record<string, any>;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  tripId: string;
  status: string;
  color: string;
}
