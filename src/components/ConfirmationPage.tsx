import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface ConfirmationPageProps {
  activityName: string;
  onConfirm: () => void;
}

export const ConfirmationPage: React.FC<ConfirmationPageProps> = ({
  activityName,
  onConfirm,
}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md text-center animate-slide-up">
        {/* Success Icon */}
        <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-success/15 mb-8">
          <CheckCircle2 className="w-16 h-16 text-success" strokeWidth={1.5} />
        </div>

        {/* Message */}
        <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
          Activity started!
        </h1>
        <p className="text-xl text-muted-foreground mb-2">
          You have started:
        </p>
        <p className="text-2xl font-heading font-semibold text-primary mb-10">
          {activityName}
        </p>

        {/* Confirm Button */}
        <Button
          onClick={onConfirm}
          size="xl"
          className="w-full"
        >
          <span>OK</span>
          <ArrowRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};
