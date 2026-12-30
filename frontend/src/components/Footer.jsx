import { Link } from 'react-router-dom';
import { Code, Globe, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 px-4 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <p>© 2026 CareerPilot AI. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/" className="hover:text-gray-900">Home</Link>
          <Link to="/dashboard" className="hover:text-gray-900">Dashboard</Link>
          <Link to="/about" className="hover:text-gray-900">About</Link>
        </div>
        <div className="flex gap-4">
          <a href="#" aria-label="GitHub" className="hover:text-gray-900"><Code className="w-5 h-5" /></a>
          <a href="#" aria-label="Website" className="hover:text-gray-900"><Globe className="w-5 h-5" /></a>
          <a href="#" aria-label="Email" className="hover:text-gray-900"><Mail className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}