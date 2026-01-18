import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserCircle, ArrowRight, AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onLogin: (userId: string) => void;
}

// Mock valid user IDs for demo
const VALID_USER_IDS = ['1001', '1002', '1003', 'ANNA24', 'ERIK20', 'BENGT56'];

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userId.trim()) {
      setError('Please enter your ID');
      triggerShake();
      return;
    }

    if (!VALID_USER_IDS.includes(userId.toUpperCase())) {
      setError('Invalid ID. Please try again.');
      triggerShake();
      return;
    }

    setError('');
    onLogin(userId);
  };

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };


  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md animate-slide-up">
        {/* Logo/Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-6">
            <UserCircle className="w-14 h-14 text-primary" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Activity Log
          </h1>
          <p className="text-muted-foreground text-lg">
            Log in to continue
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label htmlFor="userId" className="block text-lg font-medium text-foreground">
              Enter your user ID
            </label>
            <Input
              id="userId"
              type="text"
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value);
                if (error) setError('');
              }}
              placeholder="Your ID..."
              className={`h-16 text-xl px-6 rounded-xl border-2 transition-all duration-200 ${
                error 
                  ? 'border-destructive bg-destructive/5 focus:border-destructive' 
                  : 'border-border focus:border-primary'
              } ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
              autoComplete="off"
              autoFocus
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 border-2 border-destructive/30 animate-slide-up">
              <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0" />
              <span className="text-destructive font-medium">{error}</span>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            size="xl"
            className="w-full"
          >
            <span>Log in</span>
            <ArrowRight className="w-6 h-6" />
          </Button>
        </form>

        {/* Demo hint */}
        <p className="text-center text-muted-foreground mt-8 text-sm">
          Demo IDs: 1001, 1002, ANNA24, ERIK20, BENGT56
        </p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-8px); }
          20%, 40%, 60%, 80% { transform: translateX(8px); }
        }
      `}</style>
    </div>
  );
};
