import React from 'react';
import { Head } from '@inertiajs/react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layout
import DashboardLayout from '../Dashboard/Layouts/DashboardLayout';

// Pages
import Overview from './Dashboard/Overview';
import OperationalPage from './Dashboard/OperationalPage';
import Service from './Dashboard/Service';
import ProjectPage from './Dashboard/ProjectPage';
import ExecutivePage from './Dashboard/ExecutivePage';
import ClientPage from './Dashboard/ClientPage';
import ContactPage from './Dashboard/ContactPage';
import AboutPage from './Dashboard/AboutPage';
import PlanPage from './Dashboard/PlanPage';

export default function Dashboard({ auth = {} }) {
    return (
        <>
            <Head title="Mystrix IT · Admin Dashboard" />
            
            <BrowserRouter basename="/dashboard">
                <Routes>
                    <Route element={<DashboardLayout user={auth?.user} />}>
                        <Route index element={<Overview />} />
                        <Route path="operational" element={<OperationalPage />} />
                        <Route path="service" element={<Service />} />
                        <Route path="projects" element={<ProjectPage />} />
                        <Route path="executive" element={<ExecutivePage />} />
                        <Route path="plan" element={<PlanPage />} />
                        <Route path="client" element={<ClientPage />} />
                        <Route path="contact" element={<ContactPage />} />
                        <Route path="about" element={<AboutPage />} />
                        
                        {/* Catch-all to redirect back to overview if path is unknown within dashboard */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}
