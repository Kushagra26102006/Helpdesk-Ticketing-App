import React, { useState } from 'react';
import { PaperClipIcon, FaceSmileIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

const ReplyBox = ({ onSend }) => {
    const [activeTab, setActiveTab] = useState('public'); // 'public' or 'private'
    const [message, setMessage] = useState('');

    const handleSubmit = () => {
        if (!message.trim()) return;
        onSend(message, activeTab);
        setMessage('');
    };

    return (
        <div className="border border-gray-200 rounded-lg bg-white shadow-sm">
            <div className="flex border-b border-gray-100">
                <button
                    className={clsx(
                        "px-4 py-3 text-sm font-medium transition-colors relative",
                        activeTab === 'public' ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
                    )}
                    onClick={() => setActiveTab('public')}
                >
                    Public Reply
                    {activeTab === 'public' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-t-full" />
                    )}
                </button>
                <button
                    className={clsx(
                        "px-4 py-3 text-sm font-medium transition-colors relative",
                        activeTab === 'private' ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
                    )}
                    onClick={() => setActiveTab('private')}
                >
                    Private Note
                    {activeTab === 'private' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-500 rounded-t-full" />
                    )}
                </button>
            </div>

            <div className={clsx("p-4", activeTab === 'private' ? "bg-yellow-50/30" : "bg-white")}>
                <textarea
                    className="w-full text-sm text-gray-700 border-0 focus:ring-0 resize-none min-h-[120px] bg-transparent"
                    placeholder={activeTab === 'public' ? "Type a reply to the customer..." : "Add a private note for the team..."}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">
                    <div className="flex gap-2 text-gray-400">
                        <button className="hover:text-gray-600 transition-colors">
                            <PaperClipIcon className="w-5 h-5" />
                        </button>
                        <button className="hover:text-gray-600 transition-colors">
                            <FaceSmileIcon className="w-5 h-5" />
                        </button>
                    </div>
                    <button
                        onClick={handleSubmit}
                        className={clsx(
                            "px-4 py-2 rounded-lg text-white text-sm font-medium transition-colors shadow-sm",
                            activeTab === 'public'
                                ? "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
                                : "bg-yellow-500 hover:bg-yellow-600 shadow-yellow-200"
                        )}
                    >
                        {activeTab === 'public' ? 'Send Reply' : 'Save Note'}
                    </button>
                </div>

                {/* Draft Indicator */}
                {message && (
                    <div className="absolute right-4 mt-2 text-xs text-gray-400">
                        Draft saved
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReplyBox;
