import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/UI';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <div className="text-9xl font-bold text-white opacity-20 mb-4">404</div>
          <h1 className="text-4xl font-bold text-white mb-2">Page Not Found</h1>
          <p className="text-xl text-white/80">
            Sorry, the page you're looking for doesn't exist.
          </p>
        </div>

        <div className="space-y-3 mt-8">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Go to Dashboard
          </Button>
          <Button
            variant="ghost"
            size="lg"
            fullWidth
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
