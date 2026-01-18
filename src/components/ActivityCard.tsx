//Hej Rodo
//Hej sara
import React from "react";
import { Button } from "@/components/ui/button";
import { Activity } from "@/types/activity";
import { Play, Square, RefreshCw, Clock, CheckCircle2 } from "lucide-react";
import { Check } from "lucide-react";
import { Dashboard } from "./Dashboard";

interface ActivityCardProps {
  activity: Activity;
  onStart: (id: string) => void;
  onEnd: (id: string) => void;
  onChangeActivity: (id: string) => void;
  onDelete?: (id: string) => void;
  onMarkAsCompleted?: (
    id: string,
    newStartTime?: string,
    newEndTime?: string
  ) => void;
  isOtherActivityActive: boolean;
  isCurrentTime: boolean; // true if activity is scheduled for the current time
  canModify: boolean; //true if the activity is current or future
  canDelete: boolean; // true if the activity can be deleted (future or current but not active)
  canMarkAsCompleted: boolean; // true if the activity can be marked as completed (past and not completed)
}

const generateTimes = () => {
  const times: string[] = [];

  for (let h = 5; h < 23; h++) {
    for (let m = 0; m < 60; m += 15) {
      const hour = h.toString().padStart(2, "0");
      const minute = m.toString().padStart(2, "0");
      times.push(`${hour}:${minute}`);
    }
  }

  return times;
};

const TIMES = generateTimes();

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onStart,
  onEnd,
  onChangeActivity,
  onDelete,
  onMarkAsCompleted,
  isOtherActivityActive,
  isCurrentTime,
  canModify,
  canDelete,
  canMarkAsCompleted,
}) => {
  const { id, name, timeSlot, isActive, isCompleted } = activity;

  const [showConfirmDelete, setShowConfirmDelete] = React.useState(false);
  const [showConfirmStart, setShowConfirmStart] = React.useState(false);
  const [showConfirmFinish, setShowConfirmFinish] = React.useState(false);
  const [showConfirmCompleted, setShowConfirmCompleted] = React.useState(false);
  const [selectedActivity, setSelectedActivity] =
    React.useState<Activity | null>(null);
  const [newStartTime, setNewStartTime] = React.useState("");
  const [newEndTime, setNewEndTime] = React.useState("");

  return (
    <div
      className={`relative p-6 rounded-2xl border-2 transition-all duration-300 animate-slide-up card-shadow ${
        isActive
          ? "border-primary bg-primary/5"
          : isCompleted
          ? "border-success/50 bg-success/5"
          : isCurrentTime
          ? "border-blue-400 bg-blue-100 hover:border-blue-300"
          : "border-border bg-card hover:border-primary/30"
      }`}
    >
      {/*Delete Confirmation Dialog*/}
      {showConfirmDelete && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-2">Delete Activity?</h3>
            <p className="mb-4">
              Are you sure you want to delete this activity: <br />
              <strong>
                {name} ({timeSlot})
              </strong>
              ? <br />
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setShowConfirmDelete(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                onClick={() => {
                  onDelete?.(id);
                  setShowConfirmDelete(false);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      

      {/*Start Confirmation Dialog*/}
      {showConfirmStart && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-2">Start Activity?</h3>
            <p className="mb-4">
              Are you sure you want to start this activity: <br />
              <strong>
                {name} ({timeSlot})
              </strong>
              ? <br />
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setShowConfirmStart(false)}
              >
                Cancel
              </button>
              <button
                className="px-6 py-2 rounded bg-green-600 text-white hover:bg-green-700"
                onClick={() => {
                  onStart(id);
                  setShowConfirmStart(false);
                }}
              >
                Start
              </button>
            </div>
          </div>
        </div>
      )}






      {/*Finish Confirmation Dialog*/}
      {showConfirmFinish && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-2">Finish Activity?</h3>
            <p className="mb-4">
              Are you sure you want to finish this activity: <br />
              <strong>
                {name} ({timeSlot})
              </strong>
              ? <br />
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setShowConfirmFinish(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                onClick={() => {
                  onEnd(id);
                  setShowConfirmFinish(false);
                }}
              >
                Finish
              </button>
            </div>
          </div>
        </div>
      )}

      {/*Mark as Completed Confirmation Dialog*/}
      {showConfirmCompleted && selectedActivity && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-2">Mark as Completed</h3>
            <p className="mb-4">
              Select new start and end times for the activity: <br />
              <strong>
                {selectedActivity.name} ({selectedActivity.timeSlot})
              </strong>
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4 max-h-60 overflow-y-auto">
              {/* Start Time */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Start Time</p>
                <div className="flex flex-col gap-2">
                  {TIMES.map((t) => (
                    <Button
                      key={t}
                      variant={
                        newStartTime === t ? "activityActive" : "activity"
                      }
                      className="w-full justify-between"
                      onClick={() => setNewStartTime(t)}
                    >
                      {t}
                      {newStartTime === t && <Check />}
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
                      variant={newEndTime === t ? "activityActive" : "activity"}
                      className="w-full justify-between"
                      onClick={() => setNewEndTime(t)}
                      disabled={newStartTime && t <= newStartTime}
                    >
                      {t}
                      {newEndTime === t && <Check />}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="destructive"
                onClick={() => setShowConfirmCompleted(false)}
              >
                Cancel
              </Button>
              <Button
                variant = "default"
                disabled={!(newEndTime > newStartTime)}
                onClick={() => {
                  onMarkAsCompleted?.(
                    selectedActivity.id,
                    newStartTime,
                    newEndTime
                  );
                  setShowConfirmCompleted(false);
            
                }}
              >
                Mark as Completed
              </Button>
            </div>
          </div>
        </div>
      )}

      {/*Stacks (info+delete) and action buttons vertically*/}
      <div className="flex flex-col lg:items-start gap-2">
        {/*Puts info and delete button on the same top row */}
        <div className="flex items-start justify-between w-full">
          {/* Activity Info */}
          <div className="flex-1 min-w-0 flex items-center">
            <div className="flex items-start gap-3">
              {isCompleted ? (
                <CheckCircle2 className="w-6 h-6 text-success flex-shrink-0" />
              ) : isActive ? (
                <div className="w-6 h-6 rounded-full bg-primary animate-pulse-gentle flex-shrink-0" />
              ) : (
                <Clock className="w-6 h-6 text-muted-foreground flex-shrink-0" />
              )}
              <div className="flex flex-col flex-1">
                <h3 className="text-xl font-heading font-semibold text-foreground truncate">
                  {name}
                </h3>
                <p className="text-muted-foreground text-lg mt-1">
                  {isCompleted &&
                  activity.actualStartTime &&
                  activity.actualEndTime
                    ? `${activity.actualStartTime} - ${activity.actualEndTime}`
                    : timeSlot}
                </p>
                {isActive && activity.actualStartTime && (
                  <span className="text-sm text-primary">
                    Started at {activity.actualStartTime}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Delete button */}
          {canDelete && onDelete && (
            <Button
              onClick={() => setShowConfirmDelete(true)}
              variant="ghost"
              size="sm"
              className="justify-between bg-red-600 hover:bg-red-700 text-white w-8 h-8 p-0 flex items-center justify-center rounded-md"
              title="Delete Activity"
            >
              x
            </Button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 lg:flex-shrink-0">
          {/* Start/Finish buttons: only for current activity */}
          {!isCompleted && !canMarkAsCompleted && (
            <>
              {isActive ? (
                <Button
                  variant="destructive"
                  size="lg"
                  onClick={() => setShowConfirmFinish(true)}
                  className="min-w-[160px]"
                >
                  <Square className="w-5 h-5" />
                  <span>Finish</span>
                </Button>
              ) : (
                <Button
                  variant="success"
                  size="lg"
                  onClick={() => setShowConfirmStart(true)}
                  disabled={!isCurrentTime || isOtherActivityActive}
                  className="min-w-[160px] disabled:opacity-50 disabled:cursor-not-allowed"
                  title={
                    !isCurrentTime
                      ? "You can start this activity when its scheduled time begins"
                      : isOtherActivityActive
                      ? "Another activity is already active"
                      : undefined
                  }
                >
                  <Play className="w-5 h-5" />
                  {/* Show text ONLY when button is enabled */}
                  {isCurrentTime && !isOtherActivityActive && (
                    <span>Start</span>
                  )}
                </Button>
              )}
            </>
          )}

          {canModify && !isActive && !isCompleted && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onChangeActivity(id)}
              className="min-w-[110px] ml-auto mt-4 hover:bg-primary hover:text-white hover:border-primary"

            >
              <RefreshCw className="w-4 h-4" />
              <span>Modify</span>
            </Button>
          )}

          {canMarkAsCompleted && onMarkAsCompleted && (
            <Button
              onClick={() => {
                setShowConfirmCompleted(true);
                setSelectedActivity(activity);
              }}
              variant="outline"
              size="lg"
              className="min-w-[160px] hover:bg-primary hover:text-white hover:border-primary"
              title="Mark as Completed"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Mark as Completed</span>
            </Button>
          )}

          {isCompleted && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-success/10 text-success font-medium">
              <CheckCircle2 className="w-5 h-5" />
              <span>Completed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
