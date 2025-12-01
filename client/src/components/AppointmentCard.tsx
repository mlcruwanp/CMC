import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, MapPin, Check, X } from "lucide-react";

export interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  time: string;
  date: string;
  type: string;
  doctor: string;
  room: string;
  status: "scheduled" | "confirmed" | "completed" | "cancelled";
}

interface AppointmentCardProps {
  appointment: Appointment;
  onConfirm?: (appointment: Appointment) => void;
  onCancel?: (appointment: Appointment) => void;
  onComplete?: (appointment: Appointment) => void;
}

export function AppointmentCard({ appointment, onConfirm, onCancel, onComplete }: AppointmentCardProps) {
  const statusColors = {
    scheduled: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    confirmed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    completed: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
    cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Card className="hover-elevate" data-testid={`card-appointment-${appointment.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                {getInitials(appointment.patientName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-medium">{appointment.patientName}</h4>
              <p className="text-xs text-muted-foreground font-mono">{appointment.patientId}</p>
            </div>
          </div>
          <Badge variant="secondary" className={statusColors[appointment.status]}>
            {appointment.status}
          </Badge>
        </div>

        <div className="mt-3 space-y-1.5">
          <p className="text-sm font-medium">{appointment.type}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{appointment.time}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{appointment.room}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Dr. {appointment.doctor}</p>
        </div>

        {appointment.status === "scheduled" && (
          <div className="mt-3 flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              onClick={() => onConfirm?.(appointment)}
              data-testid={`button-confirm-${appointment.id}`}
            >
              <Check className="h-3 w-3 mr-1" />
              Confirm
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onCancel?.(appointment)}
              data-testid={`button-cancel-${appointment.id}`}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        )}
        {appointment.status === "confirmed" && (
          <div className="mt-3">
            <Button
              size="sm"
              className="w-full"
              onClick={() => onComplete?.(appointment)}
              data-testid={`button-complete-${appointment.id}`}
            >
              Mark Complete
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
