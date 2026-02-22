import { useNavigate } from '@tanstack/react-router';
import { CheckCircle2, Home, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function BookingConfirmationPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="relative">
            <img
              src="/assets/generated/music-note-icon.dim_128x128.png"
              alt="Music note"
              className="w-32 h-32 opacity-20"
            />
            <CheckCircle2 className="absolute inset-0 m-auto h-20 w-20 text-stage-orange" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-stage-orange to-stage-red bg-clip-text text-transparent">
            Booking Request Submitted!
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">
            Thank you for your booking request. We've received your information and will get back to you shortly with availability and pricing details.
          </p>
        </div>

        <div className="bg-muted/50 rounded-2xl p-6 max-w-md mx-auto">
          <h3 className="font-semibold mb-2">What happens next?</h3>
          <ul className="text-sm text-muted-foreground space-y-2 text-left">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Our team will review your booking request</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>We'll check the band's availability for your event date</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>You'll receive a response within 24-48 hours</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>We'll provide pricing and next steps</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => navigate({ to: '/' })}
            variant="outline"
            size="lg"
          >
            <Home className="mr-2 h-5 w-5" />
            Browse More Bands
          </Button>
          <Button
            onClick={() => navigate({ to: '/' })}
            size="lg"
            className="bg-gradient-to-r from-stage-orange to-stage-red hover:from-stage-orange/90 hover:to-stage-red/90 text-white font-semibold"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Book Another Event
          </Button>
        </div>
      </div>
    </div>
  );
}
