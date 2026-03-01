import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => (
    <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">About Guitar Shop</h1>

        <p className="text-gray-700 mb-4">
            This is a small demo application for managing guitars and users. It includes
            a React + TypeScript frontend and a NestJS backend. The UI demonstrates
            listing, creating and editing guitars, plus a protected user management area
            that requires authentication.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-4 rounded shadow-sm">
                <h3 className="font-semibold">How to use</h3>
                <ul className="list-disc list-inside text-sm text-gray-700 mt-2">
                    <li>Browse guitars on the Home and Guitars pages.</li>
                    <li>To add a guitar, log in and use the "Add Guitar" page.</li>
                    <li>To manage users, log in and open the <Link to="/users" className="text-indigo-600 underline">Users</Link> page.</li>
                </ul>
            </div>

            <div className="bg-white p-4 rounded shadow-sm">
                <h3 className="font-semibold">Developer notes</h3>
                <p className="text-sm text-gray-700 mt-2">
                    Run the backend (NestJS) on port 3000 and the frontend dev server (Vite) locally.
                    If you need a quick test account, you can create one via the Users page or
                    use localStorage-based dev-login (see README) for quick access in development.
                </p>
            </div>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
            <h3 className="font-semibold mb-2">Quick links</h3>
            <div className="flex flex-wrap gap-3">
                <Link to="/" className="px-3 py-2 bg-indigo-600 text-white rounded">Home</Link>
                <Link to="/guitars" className="px-3 py-2 bg-gray-200 rounded">Guitars</Link>
                <Link to="/login" className="px-3 py-2 bg-green-600 text-white rounded">Login</Link>
                <Link to="/users" className="px-3 py-2 bg-yellow-400 rounded">Users (protected)</Link>
            </div>
        </div>
    </div>
);

export default About;