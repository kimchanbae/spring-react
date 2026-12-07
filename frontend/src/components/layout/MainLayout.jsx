import React from 'react';
import { Outlet } from 'react-router-dom';

import Header from "./Header"
import Sidebar from "./Sidebar"

export const accessToken = sessionStorage.getItem('accessToken');

function MainLayout() {
    return(
        <div className="flex min-h-screen">
            <Sidebar />
            
            <div className="flex-1 min-w-0">
                <Header />

                <main className="p-6"><Outlet /></main>
            </div>
        </div>
    )
}

export default MainLayout