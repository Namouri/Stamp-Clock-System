import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Check } from "lucide-react";

interface AddActivityModal {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: {
    department: string;
    activity: string;
    startTime: string;
    endTime: string;
  }) => void;
}

const DEPARTMENTS = ["Warehouse", "Office", "Support"];

const ACTIVITIES_BY_DEPARTMENT: Record<string, string[]> = {
  Warehouse: ["Cleaning", "Inventory", "Transport"],
  Office: ["Documentation", "Administration", "Meeting"],
  Support: ["Customer Service", "Quality Assurance", "Training"],
};

const getCurrentTimeString = () => {
  const now = new Date();
  const hour = now.getHours().toString().padStart(2, "0");
  const minute = now.getMinutes().toString().padStart(2, "0");
  return `${hour}:${minute}`;
};


const generateTimes = () => {
  const times: string[] = [];

  const nowString = getCurrentTimeString(); // ✅ current time option
  const startHour = 5; // 05:00
  const endHour = 20; // 20:00

  const current = new Date();
  current.setHours(startHour, 0, 0, 0); // start at 05:00

  while (current.getHours() < endHour) {
    const hour = current.getHours().toString().padStart(2, "0");
    const minute = current.getMinutes().toString().padStart(2, "0");
    const time = `${hour}:${minute}`;

    times.push(time);
    current.setMinutes(current.getMinutes() + 15);
  }

  return times.includes(nowString)
    ? times
    : [nowString, ...times];
};



const TIMES = generateTimes();

type Step = "department" | "activity" | "time" | "summary";

export const AddActivityModal: React.FC<AddActivityModal> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [step, setStep] = useState<Step>("department");
  const [department, setDepartment] = useState("");
  const [activity, setActivity] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  if (!isOpen) return null;

  const resetAndClose = () => {
    setStep("department");
    setDepartment("");
    setActivity("");
    setStartTime("");
    setEndTime("");
    onClose();
  };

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
              {step === "department" && "Departments"}
              {step === "activity" && department}
              {step === "time" && activity}
              {step === "summary" && "Summary"}
            </h2>
            {(step === "department" ||
              step === "activity" ||
              step === "time") && (
              <p className="text-gray-500">
                Choose <span>{step}</span>
              </p>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={resetAndClose}>
            <X />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 flex-row">
          {step === "department" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {DEPARTMENTS.map((d) => (
                  <Button
                    key={d}
                    className="w-full justify-between"
                    variant={department === d ? "activityActive" : "activity"}
                    onClick={() => setDepartment(d)}
                  >
                    {d}
                    {department === d && <Check />}
                  </Button>
                ))}
              </div>
            </>
          )}

          {step === "activity" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {ACTIVITIES_BY_DEPARTMENT[department].map((a) => (
                  <Button
                    key={a}
                    className="w-full justify-between flex-row"
                    variant={activity === a ? "activityActive" : "activity"}
                    onClick={() => setActivity(a)}
                  >
                    {a}
                    {activity === a && <Check />}
                  </Button>
                ))}
              </div>
            </>
          )}

          {step === "time" && (
            <>
              <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                {/* Start Time */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Start Time
                  </p>
                  <div className="flex flex-col gap-2">
                    {TIMES.map((t) => (
                      <Button
                        key={t}
                        variant={
                          startTime === t ? "activityActive" : "activity"
                        }
                        className="w-full justify-between"
                        onClick={() => setStartTime(t)}
                      >
                        {t}
                        {startTime === t && <Check />}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* End Time */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">End Time</p>
                  <div className="flex flex-col gap-2">
                    {TIMES.map((t) => (
                      <Button
                        key={t}
                        variant={endTime === t ? "activityActive" : "activity"}
                        className="w-full justify-between"
                        onClick={() => setEndTime(t)}
                        disabled={startTime && t <= startTime} // prevent invalid end time
                      >
                        {t}
                        {endTime === t && <Check />}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {step === "summary" && (
            <div className="space-y-2">
              <p>
                <strong>Department:</strong> {department}
              </p>
              <p>
                <strong>Activity:</strong> {activity}
              </p>
              <p>
                <strong>Time:</strong> {startTime} – {endTime}
              </p>

              <p className="text-sm text-muted-foreground mt-4">
                Take a moment to review your choices. You can still go back if
                something needs changing.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex gap-2">
          {step !== "department" && (
            <Button
              variant="secondary"
              onClick={() => {
                if (step === "activity") setStep("department");
                if (step === "time") setStep("activity");
                if (step === "summary") setStep("time");
              }}
            >
              Back
            </Button>
          )}

          {step !== "summary" ? (
            <Button
              className="flex-1"
              disabled={
                (step === "department" && !department) ||
                (step === "activity" && !activity) ||
                (step === "time" &&
                  (!startTime || !endTime || endTime <= startTime))
              }
              onClick={() => {
                if (step === "department") setStep("activity");
                else if (step === "activity") setStep("time");
                else if (step === "time") setStep("summary");
              }}
            >
              Next
            </Button>
          ) : (
            <Button
              className="flex-1"
              onClick={() => {
                console.log("OK clicked", onConfirm);
                onConfirm({ department, activity, startTime, endTime });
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
