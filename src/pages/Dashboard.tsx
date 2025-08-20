import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCompany } from '../contexts/CompanyContext';
import { useNavigate } from 'react-router-dom';
import { Calendar, Car, Clock, MapPin, Users } from 'lucide-react';
import { TripRequest } from '../types';

const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { currentCompany } = useCompany();
  const navigate = useNavigate();
  const [recentTrips, setRecentTrips] = useState<TripRequest[]>([]);
  const [stats, setStats] = useState({
    totalTrips: 0,
    pendingTrips: 0,
    activeTrips: 0,
    completedTrips: 0
  });

  useEffect(() => {
    // Mock data - in real app, fetch from Firebase
    const mockTrips: TripRequest[] = [
      {
        id: '1',
        companyId: 'company-1',
        patientId: 'patient-1',
        patientName: 'Sarah Johnson',
        hospitalId: 'hospital-1',
        destination: 'Medical Center',
        destinationAddress: '123 Medical Dr, City, State',
        departureTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        expectedReturnTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
        returnTimeRange: {
          start: new Date(Date.now() + 3.5 * 60 * 60 * 1000),
          end: new Date(Date.now() + 4.5 * 60 * 60 * 1000)
        },
        status: 'pending',
        specialNeeds: ['Wheelchair accessible'],
        notes: 'Patient has mobility issues',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        companyId: 'company-1',
        patientId: 'patient-2',
        patientName: 'Michael Chen',
        hospitalId: 'hospital-1',
        destination: 'Pharmacy',
        destinationAddress: '456 Pharmacy Ave, City, State',
        departureTime: new Date(Date.now() + 1 * 60 * 60 * 1000),
        expectedReturnTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
        returnTimeRange: {
          start: new Date(Date.now() + 1.5 * 60 * 60 * 1000),
          end: new Date(Date.now() + 2.5 * 60 * 60 * 1000)
        },
        status: 'in-progress',
        specialNeeds: [],
        notes: 'Regular medication pickup',
        createdAt: new Date(),
        updatedAt: new Date(),
        assignedDriver: 'driver-1'
      }
    ];

    setRecentTrips(mockTrips);
    setStats({
      totalTrips: 156,
      pendingTrips: 8,
      activeTrips: 3,
      completedTrips: 145
    });
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {currentUser?.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here's what's happening with {currentCompany?.name}'s non-emergency taxi service today.
        </p>
        {currentCompany && (
          <div className="mt-4 p-3 bg-blue-50 rounded-md">
            <p className="text-sm text-blue-800">
              <strong>Company:</strong> {currentCompany.name} • {currentCompany.subscriptionPlan} plan
            </p>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Car className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Trips</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalTrips}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingTrips}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeTrips}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Calendar className="h-6 w-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{stats.completedTrips}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Trips */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Trip Requests</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentTrips.map((trip) => (
            <div key={trip.id} className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-sm font-medium text-gray-900">
                      {trip.patientName}
                    </h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                      {trip.status}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{trip.destination}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>Depart: {formatTime(trip.departureTime)}</span>
                    </div>
                  </div>
                  {trip.specialNeeds.length > 0 && (
                    <div className="mt-2">
                      <span className="text-xs text-gray-500">Special needs: {trip.specialNeeds.join(', ')}</span>
                    </div>
                  )}
                </div>
                <div className="text-right text-sm text-gray-500">
                  <div>Return: {formatTime(trip.expectedReturnTime)}</div>
                  <div className="text-xs">
                    Range: {formatTime(trip.returnTimeRange.start)} - {formatTime(trip.returnTimeRange.end)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => navigate('/trips')}
            className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            <Car className="h-4 w-4 mr-2" />
            Trip Requests
          </button>
          <button 
            onClick={() => navigate('/calendar')}
            className="flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
          >
            <Calendar className="h-4 w-4 mr-2" />
            View Calendar
          </button>
          <button 
            onClick={() => navigate('/manage-drivers')}
            className="flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
          >
            <Users className="h-4 w-4 mr-2" />
            Manage Drivers
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

