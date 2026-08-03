import { useState } from 'react';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);
    const [activeTab, setActiveTab] = useState('policies');

    // Form states
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Dummy data for dashboard policies
    const [policies] = useState([
        { id: 1, name: 'Health Shield Plan', type: 'Health', amount: '₹5,00,000', status: 'Active' },
        { id: 2, name: 'Secure Drive Car Insurance', type: 'Auto', amount: '₹3,00,000', status: 'Pending' },
    ]);

    // Backend connected Login/Register function
    const handleAuthSubmit = async (e) => {
        e.preventDefault();

        const endpoint = isRegistering
            ? 'http://localhost:8080/api/auth/register'
            : 'http://localhost:8080/api/auth/login';

        const payload = isRegistering
            ? { username: email, name, email, password }
            : { email, password };

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert(isRegistering ? 'Registration Successful! Please login.' : 'Login Successful!');
                if (isRegistering) {
                    setIsRegistering(false);
                } else {
                    setIsLoggedIn(true);
                }
            } else {
                alert('Authentication failed. Please check your credentials or backend server.');
            }
        } catch {
            alert('Network error: Unable to connect to Spring Boot backend.');
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-semibold text-slate-800">Insurance Portal</h1>
                        <p className="text-sm text-slate-500 mt-1">Please sign in to your account</p>
                    </div>

                    <form onSubmit={handleAuthSubmit} className="space-y-4">
                        {isRegistering && (
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                    placeholder="Enter your name"
                                />
                            </div>
                        )}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                placeholder="name@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-medium hover:bg-slate-800 transition text-sm"
                        >
                            {isRegistering ? 'Create Account' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setIsRegistering(!isRegistering)}
                            className="text-sm text-blue-600 hover:underline font-medium"
                        >
                            {isRegistering ? 'Already have an account? Sign in' : "Don't have an account? Register"}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-slate-800">Insurance Portal</h1>
                <button
                    onClick={() => setIsLoggedIn(false)}
                    className="text-sm text-red-600 font-medium hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
                >
                    Logout
                </button>
            </header>

            <main className="flex-1 max-w-5xl w-full mx-auto p-6">
                <div className="flex gap-4 mb-6 border-b border-slate-200 pb-3">
                    <button
                        onClick={() => setActiveTab('policies')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                            activeTab === 'policies' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
                        }`}
                    >
                        My Policies
                    </button>
                    <button
                        onClick={() => setActiveTab('claims')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                            activeTab === 'claims' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
                        }`}
                    >
                        Claim Status
                    </button>
                </div>

                {activeTab === 'policies' ? (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-slate-800">Active Policies</h2>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                                + Buy New Policy
                            </button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            {policies.map((policy) => (
                                <div key={policy.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold text-slate-800">{policy.name}</h3>
                                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                            policy.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                        }`}>
                      {policy.status}
                    </span>
                                    </div>
                                    <p className="text-sm text-slate-500 mb-3">Type: {policy.type} Insurance</p>
                                    <p className="text-sm font-bold text-slate-700">Cover Amount: {policy.amount}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center py-12">
                        <h3 className="text-lg font-medium text-slate-700">No active claims found</h3>
                        <p className="text-sm text-slate-400 mt-1">You haven't filed any insurance claims yet.</p>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;