import React, { useState, useEffect, useMemo } from 'react';
import { Users, Search, Filter, Mail, Phone, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { motion } from 'framer-motion';

const Attendees = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [attendees, setAttendees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedEvent, setSelectedEvent] = useState('all');

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                setIsLoading(true);
                // Fetch both events (for the filter dropdown) and attendees
                const [eventsRes, attendeesRes] = await Promise.all([
                    api.get('/api/events'),
                    // This is a new endpoint you need to create on the backend
                    // For now, we'll assume it fetches all attendees for all of the user's events
                    api.get('/api/events/all/attendees') // You will need to build this endpoint
                ]);
                setEvents(eventsRes.data);
                setAttendees(attendeesRes.data);
            } catch (error) {
                console.error('Failed to fetch data:', error);
                // If the attendees endpoint fails, we'll default to an empty array
                setAttendees([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [user]);

    const filteredAttendees = useMemo(() => {
        return attendees.filter(attendee => {
            const matchesEvent = selectedEvent === 'all' || attendee.event.id === parseInt(selectedEvent);
            const matchesSearch = searchTerm ?
                attendee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                attendee.email.toLowerCase().includes(searchTerm.toLowerCase()) :
                true;
            return matchesEvent && matchesSearch;
        });
    }, [attendees, searchTerm, selectedEvent]);

    if (isLoading) {
        return <div className="text-center p-8">Loading attendees...</div>;
    }

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-black mb-2">Attendee Management</h1>
                        <p className="text-gray-600">Manage and track event attendees</p>
                    </div>

                    {/* Search and Filter Section */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="relative flex-1">
                            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search attendees..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-black"
                            />
                        </div>
                        <div className="relative">
                            <Filter size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <select
                                value={selectedEvent}
                                onChange={(e) => setSelectedEvent(e.target.value)}
                                className="pl-10 pr-8 py-2 border border-gray-300 rounded-md text-black bg-white"
                            >
                                <option value="all">All Events</option>
                                {events.map(event => (
                                    <option key={event.id} value={event.id}>{event.title}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Attendees Table or Empty State Message */}
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendee</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration Date</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredAttendees.length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="px-6 py-12 text-center text-gray-500">
                                                {attendees.length === 0 ? 'No attendees have registered for any event yet.' : 'No attendees match your current filter.'}
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredAttendees.map((attendee) => (
                                            <tr key={attendee.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="text-sm font-medium text-black">{attendee.name}</div>
                                                    <div className="text-sm text-gray-600">{attendee.email}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm text-black">{attendee.event.title}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center text-sm text-gray-600">
                                                        <Calendar size={16} className="mr-2" />
                                                        {new Date(attendee.registeredOn).toLocaleDateString()}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Attendees;