import React from 'react';
import { ToastContainer } from '../components/Feedback';
import { useToast } from '../hooks';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthLayout({ children }) {
  const { toasts, removeToast } = useToast();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <Link to="/" className="mb-8 flex items-center gap-2 font-bold text-2xl text-white hover:opacity-90 transition-opacity">
        <Home className="w-8 h-8" />
        MyRooms
      </Link>

      {/* Content */}
      <div className="w-full max-w-md">{children}</div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
