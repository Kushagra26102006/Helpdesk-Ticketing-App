import React from 'react';
import {
    HomeIcon,
    TicketIcon,
    UsersIcon,
    Cog6ToothIcon,
    QuestionMarkCircleIcon,
    ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { useTickets } from '../../context/TicketContext';

const Sidebar = () => {
    const { setIsKnowledgeModalOpen } = useTickets();

    const navItems = [
        { icon: HomeIcon, label: 'Dashboard', active: false },
        { icon: TicketIcon, label: 'Tickets', active: true },
        { icon: UsersIcon, label: 'Customers', active: false },
        { icon: ChatBubbleLeftRightIcon, label: 'Messages', active: false },
        { icon: QuestionMarkCircleIcon, label: 'Help', active: false, action: () => setIsKnowledgeModalOpen(true) },
        { icon: Cog6ToothIcon, label: 'Settings', active: false },
    ];

    return (
        <div className="w-16 bg-sidebar h-screen flex flex-col items-center py-6 border-r border-gray-800 flex-shrink-0">
            <div className="mb-8">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">
                    H
                </div>
            </div>

            <nav className="flex-1 flex flex-col gap-4 w-full px-2">
                {navItems.map((item, index) => (
                    <button
                        key={index}
                        onClick={item.action}
                        className={clsx(
                            "w-10 h-10 rounded-xl flex items-center justify-center transition-colors mx-auto",
                            item.active
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                                : "text-gray-400 hover:bg-gray-800 hover:text-gray-100"
                        )}
                        title={item.label}
                    >
                        <item.icon className="w-6 h-6" />
                    </button>
                ))}
            </nav>

            <div className="mt-auto">
                <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-gray-700 p-0.5"
                />
            </div>
        </div>
    );
};

export default Sidebar;
