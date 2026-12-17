import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, ShieldCheck } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#141414] px-4 py-16 text-white">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#1B1B1F] p-8 text-center shadow-floating sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059]">
          <Compass className="h-7 w-7" />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
          Error 404 • {COMPANY_CONFIG.name}
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
          The page you are looking for does not exist or may have been moved. Return to our main
          property showcase or access the admin portal.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A059] px-6 py-3 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#D4AF6A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C5A059]/60 hover:bg-white/10"
          >
            <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
            <span>Admin Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
