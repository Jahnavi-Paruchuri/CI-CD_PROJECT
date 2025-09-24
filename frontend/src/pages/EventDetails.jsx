import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
// <-- 1. Import new icons -->
import { Calendar, MapPin, ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import RegistrationModal from '../components/RegistrationModal';
import CreateEventModal from '../components/CreateEventModal';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        const fetchEventDetails = async () => {
            try {
                setIsLoading(true);
                const response = await api.get(`/api/events/${id}`);
                setEvent(response.data);
            } catch (err) {
                console.error("Failed to fetch event details:", err);
                setError('Failed to load event details. Please try again later.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchEventDetails();
    }, [id]);

    const handleRegister = (registrationData) => {
        console.log('Registering attendee:', registrationData);
        alert(`Thank you for registering for ${event.title}!`);
        setIsRegisterModalOpen(false);
    };

    const handleEditEvent = async (updatedEventData) => {
        try {
            const response = await api.put(`/api/events/${id}`, updatedEventData);
            setEvent(response.data);
            setIsEditModalOpen(false);
            alert('Event updated successfully!');
        } catch (error) {
            console.error('Failed to update event:', error);
            alert('Failed to update event. Please try again.');
        }
    };

    const handleDeleteEvent = async () => {
        if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
            try {
                await api.delete(`/api/events/${id}`);
                alert('Event deleted successfully.');
                navigate('/dashboard');
            } catch (error) {
                console.error('Failed to delete event:', error);
                alert('Failed to delete event. Please try again.');
            }
        }
    };

    if (isLoading) {
        return <div className="text-center p-10">Loading event...</div>;
    }

    if (error) {
        return <div className="text-center p-10 text-red-500">{error}</div>;
    }

    if (!event) {
        return <div className="text-center p-10">Event not found.</div>;
    }

    return (
        <>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Link to="/dashboard" className="inline-flex items-center text-blue-600 hover:underline mb-6">
                    <ArrowLeft size={18} className="mr-2" />
                    Back to Dashboard
                </Link>

                <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                    <div className="p-8">
                        {/* <-- 2. Title and buttons moved here into a flex container --> */}
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
                            <div className="flex space-x-2">
                                {/* <-- 3. Edit button updated and moved --> */}
                                <button
                                    onClick={() => setIsEditModalOpen(true)}
                                    className="flex items-center bg-yellow-500 text-white px-3 py-2 rounded-md hover:bg-yellow-600 transition-colors font-semibold text-sm"
                                >
                                    <Pencil size={16} className="mr-2" />
                                    Edit
                                </button>
                                {/* <-- 4. Delete button updated and moved --> */}
                                <button
                                    onClick={handleDeleteEvent}
                                    className="flex items-center bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 transition-colors font-semibold text-sm"
                                >
                                    <Trash2 size={16} className="mr-2" />
                                    Delete
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center text-gray-600 space-x-6 mb-6">
                            <div className="flex items-center">
                                <Calendar size={18} className="mr-2" />
                                <span>{new Date(event.date).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex items-center">
                                <MapPin size={18} className="mr-2" />
                                <span>{event.location}</span>
                            </div>
                        </div>
                        <div className="prose max-w-none text-gray-700">
                            <p>{event.description}</p>
                        </div>

                        <div className="mt-8 border-t pt-6">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Actions</h2>
                            <div className="flex flex-wrap gap-4">
                                <button
                                    onClick={() => setIsRegisterModalOpen(true)}
                                    className="text-center bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors font-semibold"
                                >
                                    Register
                                </button>
                                {/* <-- 5. "View Attendees" button style updated --> */}
                                <Link
                                    to={`/event/${event.id}/attendees`}
                                    className="text-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold"
                                >
                                    View Attendees
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <RegistrationModal
                isOpen={isRegisterModalOpen}
                onClose={() => setIsRegisterModalOpen(false)}
                event={event}
                onRegister={handleRegister}
            />

            <CreateEventModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSubmit={handleEditEvent}
                initialData={event}
            />
        </>
    );
};

export default EventDetails;