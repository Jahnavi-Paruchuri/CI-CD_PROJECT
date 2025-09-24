import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, IndianRupee, Calendar, Target } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Analytics = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [analytics, setAnalytics] = useState({
        totalEvents: 0,
        totalRegistrations: 0,
        totalRevenue: 0,
        averageAttendance: 0,
        topPerformingEvent: null,
        recentEvents: []
    });

    useEffect(() => {
        const userEvents = JSON.parse(localStorage.getItem(`events_${user.id}`) || '[]');
        setEvents(userEvents);

        if (userEvents.length > 0) {
            const totalRegistrations = userEvents.reduce((sum, event) => sum + (event.registrations || 0), 0);
            const totalRevenue = userEvents.reduce((sum, event) => sum + ((event.registrations || 0) * (event.ticketPrice || 0)), 0);
            const averageAttendance = totalRegistrations / userEvents.length;

            const topEvent = userEvents.reduce((prev, current) => {
                const prevScore = (prev.registrations || 0) * (prev.ticketPrice || 0);
                const currentScore = (current.registrations || 0) * (current.ticketPrice || 0);
                return currentScore > prevScore ? current : prev;
            });

            const recentEvents = userEvents
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 5);

            setAnalytics({
                totalEvents: userEvents.length,
                totalRegistrations,
                totalRevenue,
                averageAttendance: Math.round(averageAttendance),
                topPerformingEvent: topEvent,
                recentEvents
            });
        }
    }, [user.id]);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(amount);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'draft':
                return 'bg-yellow-100 text-yellow-800';
            case 'completed':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (events.length === 0) {
        return (
            <div className="min-h-screen bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="text-center py-12">
                        <BarChart3 size={48} className="mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium text-black mb-2">No analytics data available</h3>
                        <p className="text-gray-600 mb-4">Create some events to see your analytics</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-black mb-2">Analytics Dashboard</h1>
                        <p className="text-gray-600">Track your event performance and insights</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Total Events</p>
                                    <p className="text-2xl font-bold text-black">{analytics.totalEvents}</p>
                                </div>
                                <Calendar className="text-blue-600" size={24} />
                            </div>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Total Registrations</p>
                                    <p className="text-2xl font-bold text-black">{analytics.totalRegistrations}</p>
                                </div>
                                <Users className="text-blue-600" size={24} />
                            </div>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Total Revenue</p>
                                    <p className="text-2xl font-bold text-black">{formatCurrency(analytics.totalRevenue)}</p>
                                </div>
                                <IndianRupee className="text-blue-600" size={24} />
                            </div>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Avg. Attendance</p>
                                    <p className="text-2xl font-bold text-black">{analytics.averageAttendance}</p>
                                </div>
                                <TrendingUp className="text-blue-600" size={24} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {analytics.topPerformingEvent && (
                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <div className="flex items-center space-x-2 mb-4">
                                    <Target className="text-blue-600" size={20} />
                                    <h2 className="text-lg font-semibold text-black">Top Performing Event</h2>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-medium text-black">{analytics.topPerformingEvent.title}</h3>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(analytics.topPerformingEvent.status)}`}>
                                            {analytics.topPerformingEvent.status}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-600">Registrations</p>
                                            <p className="text-lg font-semibold text-black">{analytics.topPerformingEvent.registrations || 0}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Revenue</p>
                                            <p className="text-lg font-semibold text-black">
                                                {formatCurrency((analytics.topPerformingEvent.registrations || 0) * (analytics.topPerformingEvent.ticketPrice || 0))}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-600">Date</p>
                                        <p className="text-black">{formatDate(analytics.topPerformingEvent.date)}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <div className="flex items-center space-x-2 mb-4">
                                <Calendar className="text-blue-600" size={20} />
                                <h2 className="text-lg font-semibold text-black">Recent Events</h2>
                            </div>

                            <div className="space-y-3">
                                {analytics.recentEvents.map((event, index) => (
                                    <div key={event.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                        <div>
                                            <p className="font-medium text-black text-sm">{event.title}</p>
                                            <p className="text-xs text-gray-600">{formatDate(event.date)}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-black">{event.registrations || 0} registered</p>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                                                {event.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Analytics;