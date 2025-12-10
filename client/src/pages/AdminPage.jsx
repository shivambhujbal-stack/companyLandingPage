import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function AdminPage() {
    const [activeTab, setActiveTab] = useState('projects');
    const [projects, setProjects] = useState({ image: '', name: '', description: '' });
    const [clients, setClients] = useState({ image: '', name: '', description: '', designation: '' });
    const [contacts, setContacts] = useState([]);
    const [subscribers, setSubscribers] = useState([]);

    useEffect(() => {
        if (activeTab === 'contacts') fetchContacts();
        if (activeTab === 'subscribers') fetchSubscribers();
    }, [activeTab]);

    const fetchContacts = async () => {
        const res = await axios.get(`${API_URL}/contact`);
        setContacts(res.data);
    };

    const fetchSubscribers = async () => {
        const res = await axios.get(`${API_URL}/subscribe`);
        setSubscribers(res.data);
    };

    const handleProjectSubmit = async (e) => {
        e.preventDefault();
        await axios.post(`${API_URL}/projects`, projects);
        alert('Project added!');
        setProjects({ image: '', name: '', description: '' });
    };

    const handleClientSubmit = async (e) => {
        e.preventDefault();
        await axios.post(`${API_URL}/clients`, clients);
        alert('Client added!');
        setClients({ image: '', name: '', description: '', designation: '' });
    };

    const handleImageUpload = (e, type) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            if (type === 'project') setProjects({ ...projects, image: reader.result });
            else setClients({ ...clients, image: reader.result });
        };
        if (file) reader.readAsDataURL(file);
    };

    const tabs = [
        { id: 'projects', label: 'Add Project' },
        { id: 'clients', label: 'Add Client' },
        { id: 'contacts', label: 'Contact Submissions' },
        { id: 'subscribers', label: 'Subscribers' },
    ];

    return (
        <div className="space-y-8">
            <div className="border-b border-slate-200">
                <h1 className="text-3xl font-bold text-slate-900 mb-6">Admin Panel</h1>
                <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}
              `}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                {activeTab === 'projects' && (
                    <form onSubmit={handleProjectSubmit} className="max-w-2xl space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Project Name</label>
                            <input
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={projects.name}
                                onChange={(e) => setProjects({ ...projects, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Description</label>
                            <textarea
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all h-32"
                                value={projects.description}
                                onChange={(e) => setProjects({ ...projects, description: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Image</label>
                            <input
                                type="file"
                                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                onChange={(e) => handleImageUpload(e, 'project')}
                                required
                            />
                        </div>
                        <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                            Add Project
                        </button>
                    </form>
                )}

                {activeTab === 'clients' && (
                    <form onSubmit={handleClientSubmit} className="max-w-2xl space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Client Name</label>
                            <input
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={clients.name}
                                onChange={(e) => setClients({ ...clients, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Designation</label>
                            <input
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={clients.designation}
                                onChange={(e) => setClients({ ...clients, designation: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Description</label>
                            <textarea
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all h-32"
                                value={clients.description}
                                onChange={(e) => setClients({ ...clients, description: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Image</label>
                            <input
                                type="file"
                                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                onChange={(e) => handleImageUpload(e, 'client')}
                                required
                            />
                        </div>
                        <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                            Add Client
                        </button>
                    </form>
                )}

                {activeTab === 'contacts' && (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Mobile</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">City</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {contacts.map((c) => (
                                    <tr key={c._id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{c.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{c.email}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{c.mobile}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{c.city}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'subscribers' && (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {subscribers.map((s) => (
                                    <tr key={s._id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">{s.email}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminPage;
