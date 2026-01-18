import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X, Check } from 'lucide-react';

interface ChangeActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (activityName: string) => void;
  currentActivityName: string;
}

const DEPARTMENTS = ['Warehouse', 'Office', 'Support'];

const ACTIVITIES_BY_DEPARTMENT: Record<string, string[]> = {
  Warehouse: ['Cleaning', 'Inventory', 'Transport', 'Picking'],
  Office: ['Documentation', 'Administration', 'Meeting'],
  Support: ['Customer Service', 'Quality Assurance', 'Training'],
};

type Step = 'department' | 'activity' | 'summary';

export const ChangeActivityModal: React.FC<ChangeActivityModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  currentActivityName,
}) => {
  const [step, setStep] = useState<Step>('department');
  const [department, setDepartment] = useState('');
  const [activity, setActivity] = useState('');

  // Find current department based on current activity
  useEffect(() => {
    if (isOpen && currentActivityName) {
      // Find which department contains the current activity
      let foundDept = '';
      for (const [dept, activities] of Object.entries(ACTIVITIES_BY_DEPARTMENT)) {
        if (activities.includes(currentActivityName)) {
          foundDept = dept;
          break;
        }
      }
      setDepartment(foundDept || 'Warehouse');
      setActivity(currentActivityName);
      setStep('department');
    }
  }, [isOpen, currentActivityName]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setStep('department');
    onClose();
  };

  const hasChanged = activity !== currentActivityName;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-foreground/30"
        onClick={resetAndClose}
      />

      <div
        className="relative w-full max-w-lg bg-card rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex flex-col justify-between">
            <h2 className="text-4xl font-bold">
              {step === 'department' && 'Departments'}
              {step === 'activity' && department}
              {step === 'summary' && 'Summary'}
            </h2>
            {step === 'department' && (
              <p className="text-gray-500">Choose department</p>
            )}
            {step === 'activity' && (
              <p className="text-gray-500">Choose activity</p>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={resetAndClose}>
            <X />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 flex-row">
          {step === 'department' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {DEPARTMENTS.map((d) => (
                  <Button
                    key={d}
                    className="w-full justify-between"
                    variant={department === d ? 'activityActive' : 'activity'}
                    onClick={() => setDepartment(d)}
                  >
                    {d}
                    {department === d && <Check />}
                  </Button>
                ))}
              </div>
            </>
          )}

          {step === 'activity' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {ACTIVITIES_BY_DEPARTMENT[department].map((a) => (
                  <Button
                    key={a}
                    className="w-full justify-between flex-row"
                    variant={activity === a ? 'activityActive' : 'activity'}
                    onClick={() => setActivity(a)}
                  >
                    {a}
                    {activity === a && <Check />}
                  </Button>
                ))}
              </div>
            </>
          )}

          {step === 'summary' && (
            <div className="space-y-2">
              <p>
                <strong>Current Activity:</strong> {currentActivityName}
              </p>
              <p>
                <strong>New Activity:</strong> {activity}
              </p>

              {hasChanged ? (
                <p className="text-sm text-muted-foreground mt-4">
                  You've changed the activity from "{currentActivityName}" to "{activity}".
                </p>
              ) : (
                <p className="text-sm text-muted-foreground mt-4">
                  No changes made.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex gap-2">
          {step !== 'department' && (
            <Button
              variant="secondary"
              onClick={() => {
                if (step === 'activity') setStep('department');
                if (step === 'summary') setStep('activity');
              }}
            >
              Back
            </Button>
          )}

          {step !== 'summary' ? (
            <Button
              className="flex-1"
              disabled={
                (step === 'department' && !department) ||
                (step === 'activity' && !activity)
              }
              onClick={() => {
                if (step === 'department') setStep('activity');
                else if (step === 'activity') setStep('summary');
              }}
            >
              Next
            </Button>
          ) : (
            <Button
              className="flex-1"
              onClick={() => {
                onSelect(activity);
                resetAndClose();
              }}
            >
              OK
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};