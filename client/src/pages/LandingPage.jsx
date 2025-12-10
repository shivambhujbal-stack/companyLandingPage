import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function LandingPage() {
    const [projects, setProjects] = useState([]);
    const [clients, setClients] = useState([]);
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        mobile: '',
        city: ''
    });
    const [email, setEmail] = useState('');

    useEffect(() => {
        fetchProjects();
        fetchClients();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await axios.get(`${API_URL}/projects`);
            setProjects(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchClients = async () => {
        try {
            const res = await axios.get(`${API_URL}/clients`);
            setClients(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/contact`, contactForm);
            alert('Message sent successfully!');
            setContactForm({ name: '', email: '', mobile: '', city: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubscribe = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/subscribe`, { email });
            alert('Subscribed successfully!');
            setEmail('');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-12 text-center shadow-sm">
                <div className="max-w-3xl mx-auto space-y-6">
                    <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">
                        Welcome to <span className="text-blue-600">FlipR</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        We build amazing digital experiences that transform businesses and delight users.
                    </p>
                </div>
            </section>

            {/* Projects Section */}
            <section>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900">Our Projects</h2>
                    <p className="mt-4 text-lg text-slate-600">Showcasing our best work</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div key={project._id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="aspect-video overflow-hidden bg-slate-100">
                                <img src={project.image} alt={project.name} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 space-y-4">
                                <h3 className="text-xl font-bold text-slate-900">{project.name}</h3>
                                <p className="text-slate-600 line-clamp-3">{project.description}</p>
                                <button className="inline-flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    Read More
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Clients Section */}
            <section>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900">Happy Clients</h2>
                    <p className="mt-4 text-lg text-slate-600">Trusted by industry leaders</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {clients.map((client) => (
                        <div key={client._id} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-shadow">
                            <div className="flex items-center space-x-4 mb-6">
                                <img src={client.image} alt={client.name} className="w-16 h-16 rounded-full object-cover border-2 border-blue-100" />
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">{client.name}</h3>
                                    <p className="text-sm text-blue-600 font-medium">{client.designation}</p>
                                </div>
                            </div>
                            <p className="text-slate-600 italic">"{client.description}"</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-slate-900">Contact Us</h2>
                    <p className="mt-2 text-slate-600">Get in touch with our team</p>
                </div>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Full Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={contactForm.name}
                                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Email Address</label>
                            <input
                                type="email"
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={contactForm.email}
                                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Mobile Number</label>
                            <input
                                type="tel"
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={contactForm.mobile}
                                onChange={(e) => setContactForm({ ...contactForm, mobile: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">City</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={contactForm.city}
                                onChange={(e) => setContactForm({ ...contactForm, city: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
                        Send Message
                    </button>
                </form>
            </section>

            {/* Newsletter Section */}
            <section className="bg-slate-900 rounded-2xl p-12 text-center text-white shadow-xl">
                <h2 className="text-3xl font-bold mb-4">Subscribe to our Newsletter</h2>
                <p className="text-slate-300 mb-8 max-w-xl mx-auto">Stay updated with our latest news and offers.</p>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-500 transition-colors">
                        Subscribe
                    </button>
                </form>
            </section>
        </div>
    );
}

export default LandingPage;
