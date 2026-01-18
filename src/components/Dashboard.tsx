import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ActivityCard } from "@/components/ActivityCard";
import { ChangeActivityModal } from "@/components/ChangeActivityModal";
import { AddActivityModal } from "@/components/AddActivityModal";
import { InactivityWarning } from "@/components/InactivityWarning";
import { useInactivityTimer } from "@/hooks/useInactivityTimer";
import { Activity } from "@/types/activity";
import { Plus, LogOut, Calendar } from "lucide-react";

interface DashboardProps {
  userId: string;
  onLogout: () => void;
}

// Mock initial activities
const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: "1",
    name: "Cleaning",
    timeSlot: "16:00 - 16:30",
    startTime: "16:00",
    endTime: "16:30",
    isActive: false,
    isCompleted: false,
  },
  {
    id: "2",
    name: "Documentation",
    timeSlot: "16:30 - 17:00",
    startTime: "10:00",
    endTime: "12:00",
    isActive: false,
    isCompleted: false,
  },
  {
    id: "3",
    name: "Lunch",
    timeSlot: "12:00 - 13:00",
    startTime: "12:00",
    endTime: "13:00",
    isActive: false,
    isCompleted: false,
  },
  {
    id: "4",
    name: "Customer Service",
    timeSlot: "13:00 - 15:00",
    startTime: "13:00",
    endTime: "15:00",
    isActive: false,
    isCompleted: false,
  },
  {
    id: "5",
    name: "Picking",
    timeSlot: "15:00 - 16:00",
    startTime: "15:00",
    endTime: "16:00",
    isActive: false,
    isCompleted: false,
  },
  {
    id: "6",
    name: "Documentation",
    timeSlot: "16:00 - 17:00",
    startTime: "16:00",
    endTime: "17:00",
    isActive: false,
    isCompleted: false,
  },
];

const getCurrentTime = () =>
  new Date().toLocaleTimeString('sv-SE', {
    hour: '2-digit',
    minute: '2-digit',
  });




  export const Dashboard: React.FC<DashboardProps> = ({ userId, onLogout }) => {
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);
  const [changeModalOpen, setChangeModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(
    null
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const showSuccess = (message: string) => {
  setSuccessMessage(message);
  setTimeout(() => setSuccessMessage(null), 3000);
};


  const { showWarning, countdown, dismissWarning } = useInactivityTimer({
    inactivityThreshold: 30,
    countdownDuration: 30,
    onTimeout: onLogout,
    isActive: true,
  });

  const handleStartActivity = (id: string) => {
  const now = getCurrentTime();
  const startedActivity = activities.find((a) => a.id === id);

  setActivities((prev) =>
    prev.map((a) =>
      a.id === id
        ? {
            ...a,
            isActive: true,
            actualStartTime: now, // ✅ SAVE START
          }
        : { ...a, isActive: false }
    )
  );
  if (startedActivity) {
    showSuccess(`Activity "${startedActivity.name}" started successfully!`);}
};


  const hasActiveActivity = activities.some((a) => a.isActive);

const handleEndActivity = (id: string) => {
  const now = getCurrentTime();
  const EndedActivity = activities.find((a) => a.id === id);

  setActivities((prev) =>
    prev.map((a) =>
      a.id === id
        ? {
            ...a,
            isActive: false,
            isCompleted: true,
            actualEndTime: now, // ✅ SAVE STOP
          }
        : a
    )
  );
  if (EndedActivity) {
    showSuccess(`Activity "${EndedActivity.name}" started successfully!`);}
};


  const handleOpenChangeModal = (id: string) => {
    setSelectedActivityId(id);
    setChangeModalOpen(true);
  };

  const handleChangeActivity = (newName: string) => {
  if (selectedActivityId) {
    const updatedActivity = activities.find(a => a.id === selectedActivityId);

    setActivities(
      activities.map((a) =>
        a.id === selectedActivityId ? { ...a, name: newName } : a
      )
    );

    if (updatedActivity) {
      showSuccess(`Activity "${updatedActivity.name}" updated to "${newName}" successfully!`);
    }
  }

  setSelectedActivityId(null);
};


  const handleAddActivity = (data: {
    department: string;
    activity: string;
    startTime: string;
    endTime: string;
  }) => {
    const newActivity: Activity = {
      id: Date.now().toString(),
      name: data.activity,
      timeSlot: `${data.startTime} - ${data.endTime}`,
      startTime: data.startTime,
      endTime: data.endTime,
      isActive: false,
      isCompleted: false,
    };

    // Add activity
    setActivities((prev) =>
      [...prev, newActivity].sort((a, b) => {
        const [aH, aM] = a.startTime.split(":").map(Number);
        const [bH, bM] = b.startTime.split(":").map(Number);
        return aH * 60 + aM - (bH * 60 + bM);
      })
    );

    // Show success message
    setSuccessMessage(`Activity "${data.activity}" added successfully!`);

    // Hide after 3 seconds
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleDeleteActivity = (id: string) => {
    const activity = activities.find((a) => a.id === id);
    setActivities(activities.filter((a) => a.id !== id));
    if (activity) {
    showSuccess(`"${activity.name}" deleted successfully!`);
  }};

  const handleMarkAsCompleted = (
    id: string,
    newStartTime?: string,
    newEndTime?: string
  ) => {
    const activity = activities.find((a) => a.id === id);
    setActivities((prev) =>
    prev.map((a) =>
      a.id === id
        ? {
            ...a,
            isCompleted: true,
            isActive: false,
            actualStartTime: newStartTime ?? a.actualStartTime,
            actualEndTime: newEndTime ?? a.actualEndTime,
          }
        : a
    )
  );
  if (activity) {
    showSuccess(`"${activity.name}" marked as completed`);
}};


  const selectedActivity = activities.find((a) => a.id === selectedActivityId);
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  /*To display current time in the header*/
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString("sv-SE", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  );

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("sv-SE", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  /*End of current time display code*/

  /*Determining what the currently scheduled activity is to be able to customise buttons in ActivityCard */
  const currentActivityId = (() => {
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    for (const activity of activities) {
      const [startH, startM] = activity.startTime.split(":").map(Number);
      const [endH, endM] = activity.endTime.split(":").map(Number);
      const startMinutes = startH * 60 + startM;
      const endMinutes = endH * 60 + endM;

      if (nowMinutes >= startMinutes && nowMinutes < endMinutes) {
        return activity.id;
      }
    }

    return null;
  })();
  /*End of determining what the currently scheduled activity is */

  /*Helper function to check if an activity is current or future for enabling/disabling modification */
  const getActivityStatus = (activity: Activity) => {
    const now = new Date();
    const [startHour, startMinute] = activity.startTime.split(":").map(Number);
    const [endHour, endMinute] = activity.endTime.split(":").map(Number);

    const start = new Date();
    start.setHours(startHour, startMinute, 0, 0);

    const end = new Date();
    end.setHours(endHour, endMinute, 0, 0);

    if (now >= start && now <= end) return "current";
    if (now < start) return "future";
    return "past";
  };

  /*End of helper function*/

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border card-shadow">
        <div className="container max-w-4xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                Today's schedule
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground mt-1">
                <Calendar className="w-4 h-4" />
                <span className="capitalize">{today}</span>
              </div>
            </div>

            {/* Center – live time */}
            <div className="flex justify-center sm:flex-1">
              <span className="text-4xl sm:text-5xl font-mono font-extrabold text-foreground">
                {currentTime}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-muted-foreground">
                ID:{" "}
                <span className="font-semibold text-foreground">{userId}</span>
              </span>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Log ut</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl mx-auto px-4 py-8">
        {/* Add Activity Button */}
        <Button
          onClick={() => setAddModalOpen(true)}
          size="lg"
          className="w-full mb-8"
        >
          <Plus className="w-5 h-5" />
          <span>Add new activity</span>
        </Button>

        {/* Activities List */}
        <div className="space-y-4">
          {activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onStart={handleStartActivity}
              onEnd={handleEndActivity}
              onChangeActivity={handleOpenChangeModal}
              onDelete={handleDeleteActivity}
              onMarkAsCompleted={handleMarkAsCompleted}
              isOtherActivityActive={hasActiveActivity && !activity.isActive}
              isCurrentTime={activity.id === currentActivityId}
              canModify={getActivityStatus(activity) !== "past"}
              canDelete={
                (getActivityStatus(activity) === "current" &&
                  !activity.isActive &&
                  !activity.isCompleted) ||
                getActivityStatus(activity) === "future"
              }
              canMarkAsCompleted={
                getActivityStatus(activity) === "past" && !activity.isCompleted
              }
            />
          ))}
        </div>

        {activities.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-xl">No planned activities</p>
            <p className="mt-2">Add your first activity above</p>
          </div>
        )}
      </main>

      {/* Modals */}
      <ChangeActivityModal
        isOpen={changeModalOpen}
        onClose={() => setChangeModalOpen(false)}
        onSelect={handleChangeActivity}
        currentActivityName={selectedActivity?.name || ""}
      />

      <AddActivityModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onConfirm={handleAddActivity}
      />

      {/* Inactivity Warning */}
      {showWarning && (
        <InactivityWarning countdown={countdown} onDismiss={dismissWarning} />
      )}

      {successMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded shadow-md z-50">
          {successMessage}
        </div>
      )}
    </div>
  );
};
