// Initial Mock Data
const tickets = [
    {
        id: 1,
        title: 'Cannot access the knowledge base',
        status: 'In Progress',
        priority: 'High',
        tags: ['Bug', 'Access'],
        user: {
            name: 'Alice Johnson',
            email: 'alice@example.com',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        },
        lastMessage: 'I still get a 403 error when trying to view articles.',
        time: '2m ago',
        messages: [
            {
                id: 1,
                senderType: 'user',
                type: 'public',
                content: 'Hi, I cannot access the knowledge base anymore. It acts like I am not logged in.',
                timestamp: '10:00 AM',
                sender: {
                    name: 'Alice Johnson',
                    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                }
            },
            {
                id: 2,
                senderType: 'agent',
                type: 'public',
                content: 'Hi Alice, thanks for reporting this. We are looking into permissions right now.',
                timestamp: '10:05 AM',
                sender: {
                    name: 'Support Agent',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                }
            },
            {
                id: 3,
                senderType: 'user',
                type: 'public',
                content: 'I still get a 403 error when trying to view articles.',
                timestamp: '10:15 AM',
                sender: {
                    name: 'Alice Johnson',
                    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                }
            }
        ]
    },
    {
        id: 2,
        title: 'Feature request: Dark mode',
        status: 'To Do',
        priority: 'Low',
        tags: ['Feature', 'UI'],
        user: {
            name: 'Bob Smith',
            email: 'bob@example.com',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        },
        lastMessage: 'Any updates on this?',
        time: '1h ago',
        messages: [
            {
                id: 1,
                senderType: 'user',
                type: 'public',
                content: 'It would be great to have a dark mode for the dashboard.',
                timestamp: 'Yesterday',
                sender: {
                    name: 'Bob Smith',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                }
            }
        ]
    },
    {
        id: 3,
        title: 'Payment failed for subscription',
        status: 'Done',
        priority: 'High',
        tags: ['Billing'],
        user: {
            name: 'Carol White',
            email: 'carol@example.com',
            avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        },
        lastMessage: 'Thanks, it works now!',
        time: '1d ago',
        messages: [
            {
                id: 1,
                senderType: 'user',
                type: 'public',
                content: 'My credit card was declined but it is valid.',
                timestamp: 'Mon 9:00 AM',
                sender: {
                    name: 'Carol White',
                    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                }
            },
            {
                id: 2,
                senderType: 'agent',
                type: 'public',
                content: 'We have reset the payment gateway. Please try again.',
                timestamp: 'Mon 9:10 AM',
                sender: {
                    name: 'Support Agent',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                }
            },
            {
                id: 3,
                senderType: 'user',
                type: 'public',
                content: 'Thanks, it works now!',
                timestamp: 'Mon 9:15 AM',
                sender: {
                    name: 'Carol White',
                    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                }
            }
        ]
    }
];

module.exports = { tickets };
