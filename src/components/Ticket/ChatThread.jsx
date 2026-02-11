import React, { useRef, useEffect } from 'react';
import clsx from 'clsx';
import ReplyBox from './ReplyBox';

const ChatBubble = ({ message }) => {
    const isAgent = message.senderType === 'agent';
    const isPrivate = message.type === 'private';

    return (
        <div className={clsx("flex gap-4 mb-6", isAgent ? "flex-row-reverse" : "")}>
            <img
                src={message.sender.avatar}
                alt={message.sender.name}
                className="w-10 h-10 rounded-full border border-gray-200"
            />
            <div className={clsx("max-w-[70%]", isAgent ? "items-end flex flex-col" : "")}>
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-900">{message.sender.name}</span>
                    <span className="text-xs text-gray-400">{message.timestamp}</span>
                    {isPrivate && (
                        <span className="text-xs font-medium bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded">
                            Private Note
                        </span>
                    )}
                </div>
                <div className={clsx(
                    "p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm",
                    isPrivate
                        ? "bg-yellow-50 border border-yellow-200 text-gray-800"
                        : isAgent
                            ? "bg-indigo-600 text-white rounded-tr-none"
                            : "bg-white border border-gray-200 text-gray-800 rounded-tl-none"
                )}>
                    {message.content}
                </div>
            </div>
        </div>
    );
};

const ChatThread = ({ ticket, onReply }) => {
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [ticket.messages]);

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-gray-50/50">
            {/* Header */}
            <div className="px-8 py-6 border-b border-gray-200 bg-white">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-1">{ticket.title}</h1>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span className="font-medium">#{ticket.id}</span>
                            <span>•</span>
                            <span>via {ticket.source || 'Email'}</span>
                        </div>
                    </div>
                    {/* Actions could go here */}
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-8" ref={scrollRef}>
                {ticket.messages.map((msg) => (
                    <ChatBubble key={msg.id} message={msg} />
                ))}
            </div>

            {/* Reply Box */}
            <div className="p-8 pt-0 bg-gradient-to-t from-gray-50 to-transparent">
                <ReplyBox onSend={onReply} />
            </div>
        </div>
    );
};

export default ChatThread;
