import React from 'react';
import Badge from '../Common/Badge';
import {
    UserCircleIcon,
    TagIcon,
    LinkIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';

const Section = ({ title, children, rightAction }) => (
    <div className="py-6 border-b border-gray-100 last:border-0">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</h3>
            {rightAction}
        </div>
        {children}
    </div>
);

const RightPanel = ({ ticket }) => {
    return (
        <div className="w-80 bg-white border-l border-gray-200 h-full overflow-y-auto p-6">
            {/* Status, Priority, Assignee */}
            <Section title="Properties">
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Status</span>
                        <Badge status={ticket.status} />
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Priority</span>
                        <span className="flex items-center gap-2 text-sm font-medium text-gray-900">
                            <span className={`w-2 h-2 rounded-full ${ticket.priority === 'High' ? 'bg-red-500' :
                                    ticket.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                                }`} />
                            {ticket.priority}
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Assignee</span>
                        <div className="flex items-center gap-2">
                            <img
                                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                alt="Assignee"
                                className="w-6 h-6 rounded-full"
                            />
                            <span className="text-sm text-gray-900">Me</span>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Tags */}
            <Section title="Tags" rightAction={<button className="text-indigo-600 hover:text-indigo-700 text-xs font-medium">Edit</button>}>
                <div className="flex flex-wrap gap-2">
                    {(ticket.tags || []).map((tag, idx) => (
                        <span key={idx} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                            {tag}
                        </span>
                    ))}
                    {(!ticket.tags || ticket.tags.length === 0) && (
                        <span className="text-sm text-gray-400 italic">No tags</span>
                    )}
                </div>
            </Section>

            {/* Linked Info */}
            <Section title="Contact Info">
                <div className="flex items-center gap-3 mb-3">
                    <img
                        src={ticket.user.avatar}
                        alt={ticket.user.name}
                        className="w-10 h-10 rounded-full"
                    />
                    <div>
                        <p className="text-sm font-medium text-gray-900">{ticket.user.name}</p>
                        <p className="text-xs text-gray-500">{ticket.user.email}</p>
                    </div>
                </div>
                <button className="w-full text-center text-sm text-indigo-600 border border-indigo-200 rounded-lg py-1.5 hover:bg-indigo-50 transition-colors">
                    View Profile
                </button>
            </Section>
        </div>
    );
};

export default RightPanel;
