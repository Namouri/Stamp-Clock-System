import React from 'react';
import { Button } from '@/components/ui/button';
import { LogOut, CheckCircle2 } from 'lucide-react';

interface LogoutPageProps {
  userName: string;
  onLogout: () => void;
}

export const LogoutPage: React.FC<LogoutPageProps> = ({
  userName,
  onLogout,
}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md text-center animate-slide-up">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-primary/10 mb-8">
          <CheckCircle2 className="w-16 h-16 text-primary" strokeWidth={1.5} />
        </div>

        {/* Message */}
        <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
          Good Work!
        </h1>
        <p className="text-xl text-muted-foreground mb-2">
          Your activity is registered
        </p>
        <p className="text-lg text-muted-foreground mb-10">
          User: <span className="font-semibold text-foreground">{userName}</span>
        </p>

        {/* Logout Button */}
        <Button
          onClick={onLogout}
          variant="destructive"
          size="xl"
          className="w-full"
        >
          <LogOut className="w-6 h-6" />
          <span>Log out</span>
        </Button>
      </div>
    </div>
  );
};
