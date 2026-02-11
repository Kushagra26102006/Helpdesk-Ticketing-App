const API_URL = 'http://localhost:5000';

export const fetchTickets = async () => {
    const response = await fetch(`${API_URL}/tickets`);
    if (!response.ok) throw new Error('Failed to fetch tickets');
    return response.json();
};

export const fetchTicket = async (id) => {
    const response = await fetch(`${API_URL}/tickets/${id}`);
    if (!response.ok) throw new Error('Failed to fetch ticket');
    return response.json();
};

export const sendReply = async (ticketId, content, type) => {
    const response = await fetch(`${API_URL}/tickets/${ticketId}/reply`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content, type }),
    });
    if (!response.ok) throw new Error('Failed to send reply');
    return response.json();
};

export const updateStatus = async (ticketId, status) => {
    const response = await fetch(`${API_URL}/tickets/${ticketId}/status`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error('Failed to update status');
    return response.json();
};
