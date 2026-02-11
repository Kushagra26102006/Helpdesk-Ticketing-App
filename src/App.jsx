import React from 'react';
import Layout from './components/Layout/Layout';
import TicketList from './components/Ticket/TicketList';
import ChatThread from './components/Ticket/ChatThread';
import RightPanel from './components/Ticket/RightPanel';
import KnowledgeModal from './components/Modals/KnowledgeModal';
import { TicketProvider, useTickets } from './context/TicketContext';

const AppContent = () => {
  const { tickets, currentTicket, setCurrentTicketId, addReply, loading } = useTickets();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <Layout>
      <div className="flex w-full h-full">
        <TicketList
          tickets={tickets}
          currentTicketId={currentTicket?.id}
          onSelectTicket={setCurrentTicketId}
        />

        {currentTicket ? (
          <>
            <ChatThread ticket={currentTicket} onReply={addReply} />
            <RightPanel ticket={currentTicket} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50 text-gray-400">
            Select a ticket to view details
          </div>
        )}
      </div>
      <KnowledgeModal />
    </Layout>
  );
};

function App() {
  return (
    <TicketProvider>
      <AppContent />
    </TicketProvider>
  );
}

export default App;
