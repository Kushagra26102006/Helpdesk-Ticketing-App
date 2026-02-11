import React, { useState } from 'react';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import TicketCard from './TicketCard';

const TicketList = ({ tickets, currentTicketId, onSelectTicket }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTickets = tickets.filter(ticket =>
        ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-80 flex flex-col border-r border-gray-200 bg-white h-full">
            <div className="p-4 border-b border-gray-200">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-900">Inbox</h2>
                    <button className="text-gray-400 hover:text-gray-600">
                        <FunnelIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="relative">
                    <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search tickets..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white transition-colors"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {filteredTickets.map(ticket => (
                    <TicketCard
                        key={ticket.id}
                        ticket={ticket}
                        isSelected={currentTicketId === ticket.id}
                        onClick={() => onSelectTicket(ticket.id)}
                    />
                ))}
                {filteredTickets.length === 0 && (
                    <div className="p-8 text-center text-gray-400 text-sm">
                        No tickets found
                    </div>
                )}
            </div>
        </div>
    );
};

export default TicketList;
