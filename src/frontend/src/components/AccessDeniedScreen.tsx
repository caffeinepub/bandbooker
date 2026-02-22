import { useNavigate } from '@tanstack/react-router';
import { ShieldAlert, Home } from 'lucide-react';
import { Button } from './ui/button';

export default function AccessDeniedScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-destructive/10 p-6 rounded-full">
            <ShieldAlert className="h-16 w-16 text-destructive" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">
            You don't have permission to access this page. This area is restricted to administrators only.
          </p>
        </div>

        <Button
          onClick={() => navigate({ to: '/' })}
          size="lg"
          className="bg-gradient-to-r from-stage-orange to-stage-red hover:from-stage-orange/90 hover:to-stage-red/90 text-white font-semibold"
        >
          <Home className="mr-2 h-5 w-5" />
          Go to Homepage
        </Button>
      </div>
    </div>
  );
}
