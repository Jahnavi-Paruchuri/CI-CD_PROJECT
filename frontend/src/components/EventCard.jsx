import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, IndianRupee } from 'lucide-react';

// <-- 1. Import your custom image from the assets folder -->
import conferenceImage from '../assets/conference.jpg';

const EventCard = ({ event }) => {
    if (!event) {
        return null;
    }

    // <-- 2. Added a debugging line to help you check the category name -->
    // Check your browser's developer console (F12) to see this output
    console.log(`Event: "${event.title}", Category: "${event.category}"`);

    const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // <-- 3. Added logic to choose the correct image -->
    // It checks for 'conference' in lowercase to avoid case-sensitivity issues
    const imageUrl = event.category?.toLowerCase() === 'conference'
        ? conferenceImage
        : `https://picsum.photos/seed/${event.id}/400/200`; // Default for other categories

    return (
        <div className="relative bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">

            {/* <-- 4. Use the new imageUrl variable in the src attribute --> */}
            <img
                src={imageUrl}
                alt={event.title}
                className="w-full h-40 object-cover"
            />

            {event.category && (
                <span className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                </span>
            )}

            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-black mb-2 truncate">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">{event.description}</p>

                <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                        <Calendar size={16} className="mr-2 text-gray-500" />
                        <span>{formattedDate}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                        <MapPin size={16} className="mr-2 text-gray-500" />
                        <span>{event.location}</span>
                    </div>
                    {event.capacity && (
                        <div className="flex items-center text-sm text-gray-600">
                            <Users size={16} className="mr-2 text-gray-500" />
                            <span>{event.capacity} Capacity</span>
                        </div>
                    )}
                    <div className="flex items-center text-sm text-gray-600">
                        <IndianRupee size={16} className="mr-2 text-gray-500" />
                        <span>{event.ticketPrice > 0 ? `₹${event.ticketPrice}` : 'Free'}</span>
                    </div>
                </div>

                <Link
                    to={`/event/${event.id}`}
                    className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold mt-auto"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default EventCard;