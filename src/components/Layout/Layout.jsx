import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
            <Sidebar />
            <main className="flex-1 flex overflow-hidden">
                {children}
            </main>
        </div>
    );
};

export default Layout;
