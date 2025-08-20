import React, { useState, useEffect } from 'react';
import { TripRequest } from '../types';
import { Car, Clock, MapPin, User, Filter, Plus, Search } from 'lucide-react';

const TripRequests: React.FC = () => {
  const [trips, setTrips] = useState<TripRequest[]>([]);
  const [filteredTrips, setFilteredTrips] = useState<TripRequest[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showNewTripForm, setShowNewTripForm] = useState(false);
  const [newTripForm, setNewTripForm] = useState({
    patientName: '',
    destination: '',
    destinationAddress: '',
    departureTime: (() => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(6, 0, 0, 0);
      return tomorrow.toISOString().slice(0, 16);
    })(),
    expectedReturnTime: (() => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(14, 0, 0, 0); // 2:00 PM
      return tomorrow.toISOString().slice(0, 16);
    })(),
    returnTimeStart: (() => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(14, 0, 0, 0); // 2:00 PM (same as return time)
      return tomorrow.toISOString().slice(0, 16);
    })(),
    returnTimeEnd: (() => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(15, 0, 0, 0); // 3:00 PM (1 hour after return time)
      return tomorrow.toISOString().slice(0, 16);
    })(),
    specialNeeds: [] as string[],
    notes: ''
  });
  const [specialNeedInput, setSpecialNeedInput] = useState('');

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
        departureTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
        expectedReturnTime: new Date(Date.now() + 4 * 60 * 60 * 1000),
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
      },
      {
        id: '3',
        companyId: 'company-1',
        patientId: 'patient-3',
        patientName: 'Emma Wilson',
        hospitalId: 'hospital-1',
        destination: 'Doctor Appointment',
        destinationAddress: '789 Health Blvd, City, State',
        departureTime: new Date(Date.now() + 5 * 60 * 60 * 1000),
        expectedReturnTime: new Date(Date.now() + 7 * 60 * 60 * 1000),
        returnTimeRange: {
          start: new Date(Date.now() + 6.5 * 60 * 60 * 1000),
          end: new Date(Date.now() + 7.5 * 60 * 60 * 1000)
        },
        status: 'approved',
        specialNeeds: ['Assistance walking'],
        notes: 'Follow-up appointment',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    setTrips(mockTrips);
    setFilteredTrips(mockTrips);
  }, []);

  useEffect(() => {
    let filtered = trips;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(trip =>
        trip.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(trip => trip.status === statusFilter);
    }

    setFilteredTrips(filtered);
  }, [trips, searchTerm, statusFilter]);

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

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleStatusChange = (tripId: string, newStatus: string) => {
    setTrips(prevTrips =>
      prevTrips.map(trip =>
        trip.id === tripId
          ? { ...trip, status: newStatus as any, updatedAt: new Date() }
          : trip
      )
    );
  };

  const handleNewTripSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newTrip: TripRequest = {
      id: Date.now().toString(), // Simple ID generation for demo
      companyId: 'company-1',
      patientId: `patient-${Date.now()}`,
      patientName: newTripForm.patientName,
      hospitalId: 'hospital-1',
      destination: newTripForm.destination,
      destinationAddress: newTripForm.destinationAddress,
      departureTime: new Date(newTripForm.departureTime),
      expectedReturnTime: new Date(newTripForm.expectedReturnTime),
      returnTimeRange: {
        start: new Date(newTripForm.returnTimeStart),
        end: new Date(newTripForm.returnTimeEnd)
      },
      status: 'pending',
      specialNeeds: newTripForm.specialNeeds,
      notes: newTripForm.notes,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setTrips(prevTrips => [newTrip, ...prevTrips]);
    setShowNewTripForm(false);
    setNewTripForm({
      patientName: '',
      destination: '',
      destinationAddress: '',
      departureTime: (() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(6, 0, 0, 0);
        return tomorrow.toISOString().slice(0, 16);
      })(),
      expectedReturnTime: (() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(14, 0, 0, 0); // 2:00 PM
        return tomorrow.toISOString().slice(0, 16);
      })(),
      returnTimeStart: (() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(14, 0, 0, 0); // 2:00 PM (same as return time)
        return tomorrow.toISOString().slice(0, 16);
      })(),
      returnTimeEnd: (() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(15, 0, 0, 0); // 3:00 PM (1 hour after return time)
        return tomorrow.toISOString().slice(0, 16);
      })(),
      specialNeeds: [],
      notes: ''
    });
  };

  const addSpecialNeed = () => {
    if (specialNeedInput.trim() && !newTripForm.specialNeeds.includes(specialNeedInput.trim())) {
      setNewTripForm(prev => ({
        ...prev,
        specialNeeds: [...prev.specialNeeds, specialNeedInput.trim()]
      }));
      setSpecialNeedInput('');
    }
  };

  const removeSpecialNeed = (need: string) => {
    setNewTripForm(prev => ({
      ...prev,
      specialNeeds: prev.specialNeeds.filter(n => n !== need)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Car className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Trip Requests</h1>
              <p className="text-gray-600">Manage non-emergency transportation requests</p>
            </div>
          </div>
          <button
            onClick={() => setShowNewTripForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>New Request</span>
          </button>
        </div>
      </div>

      {/* New Trip Request Form Modal */}
      {showNewTripForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-900">New Trip Request</h2>
                <button
                  onClick={() => setShowNewTripForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <form onSubmit={handleNewTripSubmit} className="px-6 py-4 space-y-6">
              {/* Patient Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTripForm.patientName}
                    onChange={(e) => setNewTripForm(prev => ({ ...prev, patientName: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter patient name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Destination *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTripForm.destination}
                    onChange={(e) => setNewTripForm(prev => ({ ...prev, destination: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Medical Center, Pharmacy"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Destination Address *
                </label>
                <input
                  type="text"
                  required
                  value={newTripForm.destinationAddress}
                  onChange={(e) => setNewTripForm(prev => ({ ...prev, destinationAddress: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter full address"
                />
              </div>

              {/* Time Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Departure Time *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={newTripForm.departureTime}
                    onChange={(e) => setNewTripForm(prev => ({ ...prev, departureTime: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Return Time *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={newTripForm.expectedReturnTime}
                    onChange={(e) => setNewTripForm(prev => ({ ...prev, expectedReturnTime: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Return Time Range Start *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={newTripForm.returnTimeStart}
                    onChange={(e) => setNewTripForm(prev => ({ ...prev, returnTimeStart: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Return Time Range End *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={newTripForm.returnTimeEnd}
                    onChange={(e) => setNewTripForm(prev => ({ ...prev, returnTimeEnd: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Special Needs */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Needs
                </label>
                <div className="flex space-x-2 mb-2">
                  <input
                    type="text"
                    value={specialNeedInput}
                    onChange={(e) => setSpecialNeedInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialNeed())}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Wheelchair accessible"
                  />
                  <button
                    type="button"
                    onClick={addSpecialNeed}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                  >
                    Add
                  </button>
                </div>
                {newTripForm.specialNeeds.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {newTripForm.specialNeeds.map((need, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                      >
                        {need}
                        <button
                          type="button"
                          onClick={() => removeSpecialNeed(need)}
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <textarea
                  value={newTripForm.notes}
                  onChange={(e) => setNewTripForm(prev => ({ ...prev, notes: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any additional information about the trip..."
                />
              </div>

              {/* Form Actions */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowNewTripForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Create Trip Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by patient name or destination..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Trips List */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">
            {filteredTrips.length} Trip Request{filteredTrips.length !== 1 ? 's' : ''}
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredTrips.map((trip) => (
            <div key={trip.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-medium text-gray-900">
                      {trip.patientName}
                    </h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                      {trip.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span className="font-medium">{trip.destination}</span>
                      </div>
                      <div className="pl-6 text-gray-500">{trip.destinationAddress}</div>
                      
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Departure: {formatTime(trip.departureTime)}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Return: {formatTime(trip.expectedReturnTime)}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-xs text-gray-500">
                        Return Range: {formatTime(trip.returnTimeRange.start)} - {formatTime(trip.returnTimeRange.end)}
                      </div>
                      
                      {trip.specialNeeds.length > 0 && (
                        <div>
                          <span className="text-xs font-medium text-gray-700">Special Needs:</span>
                          <div className="mt-1">
                            {trip.specialNeeds.map((need, index) => (
                              <span
                                key={index}
                                className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-2 mb-1"
                              >
                                {need}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {trip.notes && (
                        <div className="text-xs text-gray-600">
                          <span className="font-medium">Notes:</span> {trip.notes}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="ml-6 flex flex-col items-end space-y-3">
                  <div className="text-right text-xs text-gray-500">
                    <div>Created: {formatDate(trip.createdAt)}</div>
                    <div>Updated: {formatDate(trip.updatedAt)}</div>
                  </div>
                  
                  {trip.status === 'pending' && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleStatusChange(trip.id, 'approved')}
                        className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(trip.id, 'cancelled')}
                        className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                  
                  {trip.status === 'approved' && (
                    <button
                      onClick={() => handleStatusChange(trip.id, 'in-progress')}
                      className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                    >
                      Start Trip
                    </button>
                  )}
                  
                  {trip.status === 'in-progress' && (
                    <button
                      onClick={() => handleStatusChange(trip.id, 'completed')}
                      className="px-3 py-1 bg-gray-600 text-white text-xs rounded hover:bg-gray-700 transition-colors"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredTrips.length === 0 && (
          <div className="px-6 py-12 text-center">
            <Car className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No trips found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filters.'
                : 'Get started by creating a new trip request.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripRequests;
