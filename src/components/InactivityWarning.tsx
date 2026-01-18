import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, MousePointer } from 'lucide-react';

interface InactivityWarningProps {
  countdown: number;
  onDismiss: () => void;
}

export const InactivityWarning: React.FC<InactivityWarningProps> = ({
  countdown,
  onDismiss,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-md" />
      
      {/* Warning Modal */}
      <div className="relative w-full max-w-md bg-card rounded-2xl card-shadow-hover animate-slide-up overflow-hidden text-center">
        {/* Icon */}
        <div className="pt-10 pb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-warning/20 mb-4">
            <AlertTriangle className="w-10 h-10 text-warning" />
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pb-6">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">
            Are you still here?
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            Session is paused due to inactivity
          </p>

          {/* Countdown */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-destructive/10 animate-countdown">
              <span className="text-4xl font-heading font-bold text-destructive">
                {countdown}
              </span>
            </div>
            <p className="text-muted-foreground mt-3">
              sekunder kvar
            </p>
          </div>

          {/* Action Button */}
          <Button
            onClick={onDismiss}
            size="xl"
            className="w-full"
          >
            <MousePointer className="w-6 h-6" />
            <span>I'm still here!</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
