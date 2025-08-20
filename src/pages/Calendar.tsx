import React from 'react';
import Calendar from 'react-calendar';
import { useState, useEffect } from 'react';
import { CalendarEvent } from '../types';
import { Calendar as CalendarIcon, Clock, MapPin, User } from 'lucide-react';
import 'react-calendar/dist/Calendar.css';

const CalendarPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedEvents, setSelectedEvents] = useState<CalendarEvent[]>([]);

  const handleDateChange = (value: any) => {
    if (value instanceof Date) {
      setSelectedDate(value);
    }
  };

  useEffect(() => {
    // Mock data - in real app, fetch from Firebase
    const mockEvents: CalendarEvent[] = [
      {
        id: '1',
        title: 'Sarah Johnson - Medical Center',
        start: new Date(Date.now() + 2 * 60 * 60 * 1000),
        end: new Date(Date.now() + 4 * 60 * 60 * 1000),
        tripId: 'trip-1',
        status: 'pending',
        color: 'bg-yellow-500'
      },
      {
        id: '2',
        title: 'Michael Chen - Pharmacy',
        start: new Date(Date.now() + 1 * 60 * 60 * 1000),
        end: new Date(Date.now() + 2 * 60 * 60 * 1000),
        tripId: 'trip-2',
        status: 'in-progress',
        color: 'bg-green-500'
      },
      {
        id: '3',
        title: 'Emma Wilson - Doctor Appointment',
        start: new Date(Date.now() + 5 * 60 * 60 * 1000),
        end: new Date(Date.now() + 7 * 60 * 60 * 1000),
        tripId: 'trip-3',
        status: 'approved',
        color: 'bg-blue-500'
      }
    ];

    setEvents(mockEvents);
  }, []);

  useEffect(() => {
    // Filter events for selected date
    const filteredEvents = events.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate.toDateString() === selectedDate.toDateString();
    });
    setSelectedEvents(filteredEvents);
  }, [selectedDate, events]);

  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view === 'month') {
      const dayEvents = events.filter(event => {
        const eventDate = new Date(event.start);
        return eventDate.toDateString() === date.toDateString();
      });

      if (dayEvents.length > 0) {
        return (
          <div className="flex flex-wrap gap-1 mt-1">
            {dayEvents.slice(0, 3).map((event, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${event.color}`}
                title={event.title}
              />
            ))}
            {dayEvents.length > 3 && (
              <div className="text-xs text-gray-500">+{dayEvents.length - 3}</div>
            )}
          </div>
        );
      }
    }
    return null;
  };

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
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-3">
          <CalendarIcon className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transportation Calendar</h1>
            <p className="text-gray-600">Schedule and view non-emergency transportation requests</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <Calendar
              onChange={handleDateChange}
              value={selectedDate}
              tileContent={tileContent}
              className="w-full border-0"
            />
          </div>
        </div>

        {/* Events for Selected Date */}
        <div className="space-y-6">
          {/* Date Info */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Events for {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h2>
            
            {selectedEvents.length === 0 ? (
              <p className="text-gray-500 text-sm">No events scheduled for this date.</p>
            ) : (
              <div className="space-y-4">
                {selectedEvents.map((event) => (
                  <div key={event.id} className="border-l-4 border-blue-500 pl-4 py-3 bg-blue-50 rounded-r-md">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-gray-900">{event.title}</h3>
                        <div className="mt-1 space-y-1 text-xs text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>
                              {formatTime(new Date(event.start))} - {formatTime(new Date(event.end))}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>Transportation</span>
                          </div>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Today's Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Trips:</span>
                <span className="font-medium">{selectedEvents.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Pending:</span>
                <span className="font-medium text-yellow-600">
                  {selectedEvents.filter(e => e.status === 'pending').length}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">In Progress:</span>
                <span className="font-medium text-green-600">
                  {selectedEvents.filter(e => e.status === 'in-progress').length}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                <CalendarIcon className="h-4 w-4 mr-2" />
                Schedule New Trip
              </button>
              <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                <User className="h-4 w-4 mr-2" />
                View All Trips
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
