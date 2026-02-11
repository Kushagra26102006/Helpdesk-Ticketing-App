import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../services/api';

const TicketContext = createContext();

export const useTickets = () => useContext(TicketContext);

export const TicketProvider = ({ children }) => {
    const [tickets, setTickets] = useState([]);
    const [currentTicketId, setCurrentTicketId] = useState(null);
    const [isKnowledgeModalOpen, setIsKnowledgeModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTickets();
    }, []);

    const loadTickets = async () => {
        try {
            const data = await api.fetchTickets();
            setTickets(data);
            if (data.length > 0 && !currentTicketId) {
                setCurrentTicketId(data[0].id);
            }
        } catch (error) {
            console.error("Failed to load tickets:", error);
        } finally {
            setLoading(false);
        }
    };

    const currentTicket = tickets.find(t => t.id === currentTicketId);

    const addReply = async (content, type) => {
        if (!content || !currentTicketId) return;

        try {
            const newMsg = await api.sendReply(currentTicketId, content, type);

            // Update local state optimistically or re-fetch
            setTickets(prev => prev.map(t => {
                if (t.id === currentTicketId) {
                    return {
                        ...t,
                        messages: [...t.messages, newMsg],
                        lastMessage: type === 'public' ? `You: ${content}` : t.lastMessage
                    };
                }
                return t;
            }));
        } catch (error) {
            console.error("Failed to send reply:", error);
        }
    };

    return (
        <TicketContext.Provider value={{
            tickets,
            currentTicket,
            setCurrentTicketId,
            addReply,
            isKnowledgeModalOpen,
            setIsKnowledgeModalOpen,
            loading
        }}>
            {children}
        </TicketContext.Provider>
    );
};
