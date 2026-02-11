import React from 'react';
import Badge from '../Common/Badge';
import clsx from 'clsx';

const TicketCard = ({ ticket, isSelected, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={clsx(
                "p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50",
                isSelected ? "bg-indigo-50 border-l-4 border-l-indigo-500" : "bg-white border-l-4 border-l-transparent"
            )}
        >
            <div className="flex justify-between items-start mb-1">
                <h3 className={clsx("font-semibold text-sm truncate pr-2", isSelected ? "text-indigo-900" : "text-gray-900")}>
                    {ticket.title}
                </h3>
                <span className="text-xs text-gray-400 whitespace-nowrap">{ticket.time}</span>
            </div>
            <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-2">
                    <img
                        src={ticket.user.avatar}
                        alt={ticket.user.name}
                        className="w-5 h-5 rounded-full"
                    />
                    <span className="text-xs text-gray-500 truncate max-w-[80px]">{ticket.user.name}</span>
                </div>
                <Badge status={ticket.status} />
            </div>
            <p className="text-xs text-gray-500 mt-2 line-clamp-1">
                {ticket.lastMessage}
            </p>
        </div>
    );
};

export default TicketCard;
