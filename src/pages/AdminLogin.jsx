import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid admin email address.');
      return;
    }

    if (!password || password.length < 4) {
      setError('Please enter your password (minimum 4 characters).');
      return;
    }

    setError('');
    try {
      window.sessionStorage.setItem(
        'ab_admin_session',
        JSON.stringify({ email: trimmedEmail, loggedInAt: new Date().toISOString() })
      );
    } catch {
      // Proceed even if sessionStorage is unavailable
    }

    navigate('/admin/dashboard');
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-[#111113] text-white">
      {/* Subtle architectural backdrop glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#C5A059]/8 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#C5A059]/6 blur-3xl" />
      </div>

      {/* Top minimal header */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <Link to="/" className="group inline-flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C5A059]/35 bg-[#1B1B1F] text-white transition-colors group-hover:border-[#C5A059]">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M5 25V12.5L16 5L27 12.5V25"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 25V16.5H20V25"
                stroke="#C5A059"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <span className="font-display block text-base font-bold tracking-tight text-white">
              {COMPANY_CONFIG.name}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Admin Portal
            </span>
          </div>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-[#C5A059]/60 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#C5A059]" />
          <span>Public Website</span>
        </Link>
      </header>

      {/* Centered Login Card */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#18181B] p-7 shadow-floating sm:p-9">
          <div className="mb-7 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C5A059]/35 bg-[#C5A059]/12 text-[#C5A059]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
              {COMPANY_CONFIG.name} Management
            </p>
            <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Admin Sign In
            </h1>
            <p className="mt-2 text-sm text-white/60">
              Sign in to manage property listings, pricing, and client inquiries.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email Input */}
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C5A059]" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="khanrealestate@gmail.com"
                  className="w-full rounded-xl border border-white/12 bg-[#111113] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/35 focus:border-[#C5A059] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/25"
                />
              </div>
            </div>

            {/* Password Input with Show/Hide */}
            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C5A059]" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-white/12 bg-[#111113] py-3 pl-10 pr-11 text-sm text-white placeholder:text-white/35 focus:border-[#C5A059] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-white/55 transition-colors hover:text-[#C5A059]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center rounded-full bg-[#C5A059] px-6 py-3.5 text-sm font-semibold text-[#111113] transition-all hover:bg-[#D4AF6A] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/50"
            >
              Login to Dashboard
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/8 bg-[#111113]/80 px-4 py-3 text-center text-xs text-white/55">
            Front-end admin portal preview — enter any valid email and password to proceed to{' '}
            <span className="font-medium text-[#E8D8B5]">/admin/dashboard</span>.
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-5 text-center text-xs text-white/40">
        © {COMPANY_CONFIG.copyrightYear} {COMPANY_CONFIG.name}. Admin Access Only.
      </footer>
    </div>
  );
}
