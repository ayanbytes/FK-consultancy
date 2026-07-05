import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="text-xl font-bold tracking-tighter text-slate-900">
              FK Consultancy<span className="text-brand-green">.</span>
            </Link>
            <p className="mt-4 text-sm text-slate-600">
              Your trusted career partner in New Delhi. We connect talent with the right opportunities across WFH, Office, BPO, and International sectors.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/jobs" className="text-sm text-slate-600 hover:text-brand-green transition-colors">Browse Jobs</Link></li>
              <li><Link href="/services" className="text-sm text-slate-600 hover:text-brand-green transition-colors">Career Services</Link></li>
              <li><Link href="/about" className="text-sm text-slate-600 hover:text-brand-green transition-colors">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-brand-green mr-2 shrink-0" />
                <span className="text-sm text-slate-600">New Delhi, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-brand-green mr-2 shrink-0" />
                <span className="text-sm text-slate-600">+91 98732 06339</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-brand-green mr-2 shrink-0" />
                <span className="text-sm text-slate-600">contact@fkconsultancy.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200 text-center md:flex md:items-center md:justify-between">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} FK Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
