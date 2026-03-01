import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import About from './About';
import GuitarList from './GuitarList';
import NewGuitar from './NewGuitar';
import Login from './Login';
import UserManagement from './UserManagement';
import ProtectedRoute from './ProtectedRoute';
import Layout from './Layout';

const RoutingApp: React.FC = () => {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/guitars" element={<GuitarList />} />
                    <Route path="/guitars/new" element={<NewGuitar />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/users"
                        element={
                            <ProtectedRoute>
                                <UserManagement />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
};

export default RoutingApp;