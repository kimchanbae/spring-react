import React from 'react';

import { Routes, Route, Navigate } from "react-router-dom"

import MainLayout from '../components/layout/MainLayout.jsx'

import Dashboard from '../pages/Dashboard'
import Users from '../components/users/Users.jsx'
import Schedules from '../components/schedules/Schedules.jsx'
import Login from '../pages/login.jsx';
import Signup from '../pages/signup.jsx';

function AppRoutes() {
    return (
        <Routes>
            {/* 로그인 및 회원가입 */}
            <Route path="/" element={<Login />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/signup" element={<Signup />}></Route>

            {/* 로그인 후 관리자 레이아웃 */}
            <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<Dashboard />}></Route>
                <Route path="/users" element={<Users />}></Route>
                <Route path="/schedules" element={<Schedules />}></Route>
                <Route path="/packages" element={<div>패키지관리 페이지</div>}></Route>
                <Route path="/settings" element={<div>환경설정 페이지</div>}></Route>
            </Route>

            {/* 잘못된 경로 */}
            <Route path="*" element={<Navigate to="/" replace />}></Route>
        </Routes>
    )
}

export default AppRoutes