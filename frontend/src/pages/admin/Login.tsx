import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to sign in.');
      localStorage.setItem('adminToken', data.token);
      navigate('/admin/dashboard');
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-[#f6f1e8] lg:grid-cols-[1fr_0.85fr]">
      <section className="relative hidden overflow-hidden bg-[#302b23] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-10 top-44 h-72 w-72 rounded-full border border-white/10" />
        <Link to="/" className="relative z-10 inline-flex w-fit rounded-2xl bg-[#f6f1e8] p-3 shadow-lg">
          <img src="/ponsri-logo.png" alt="Ponsri Enterprises — Pure Water, Better Health" className="h-36 w-64 object-contain" />
        </Link>
        <div className="relative z-10 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">A quieter way to manage</p>
          <h1 className="mt-5 text-6xl leading-[1.05] text-white xl:text-7xl">Your collection, <span className="italic text-[#e4c283]">in good hands.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/65">Keep product details current and help your customers find a purifier that feels right for their home.</p>
        </div>
        <p className="relative z-10 text-xs text-white/45">Ponsri Enterprises · Rajapalayam</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-12 inline-flex rounded-xl bg-[#f6f1e8] p-2 shadow-sm lg:hidden">
            <img src="/ponsri-logo.png" alt="Ponsri Enterprises — Pure Water, Better Health" className="h-20 w-36 object-contain" />
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Admin workspace</p>
          <h2 className="mt-3 text-4xl text-[#292720]">Welcome back.</h2>
          <p className="mt-3 text-sm leading-6 text-[#656057]">Sign in to manage your product collection.</p>

          {error && <div role="alert" className="mt-7 rounded-xl border border-[#e6c6bd] bg-[#fbf1ee] px-4 py-3 text-sm text-[#8e4937]">{error}</div>}

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#5f5a51]">Username</span>
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                required
                className="w-full rounded-xl border border-[#e6ddcd] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#c48a43] focus:ring-2 focus:ring-[#b57b35]/10"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#5f5a51]">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-[#e6ddcd] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#c48a43] focus:ring-2 focus:ring-[#b57b35]/10"
              />
            </label>
            <button type="submit" disabled={loading} className="mt-2 w-full rounded-full bg-[#b57b35] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#8a5827] disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <Link to="/" className="mt-8 inline-flex text-sm text-[#81786c] transition-colors hover:text-[#b57b35]">← Return to the website</Link>
        </div>
      </section>
    </main>
  );
}
