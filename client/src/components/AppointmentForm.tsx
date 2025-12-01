import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface AppointmentFormData {
  patientId: string;
  date: string;
  time: string;
  type: string;
  doctor: string;
  room: string;
  notes: string;
}

interface AppointmentFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: AppointmentFormData) => void;
  patients?: { id: string; name: string }[];
  doctors?: string[];
}

export function AppointmentForm({
  open,
  onOpenChange,
  onSubmit,
  patients = [],
  doctors = [],
}: AppointmentFormProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    patientId: "",
    date: "",
    time: "",
    type: "",
    doctor: "",
    room: "",
    notes: "",
  });

  const handleChange = (field: keyof AppointmentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onOpenChange(false);
  };

  // todo: remove mock functionality
  const mockPatients = patients.length > 0 ? patients : [
    { id: "P001", name: "Sarah Johnson" },
    { id: "P002", name: "John Smith" },
    { id: "P003", name: "Emily Davis" },
  ];

  const mockDoctors = doctors.length > 0 ? doctors : [
    "Emily Carter",
    "Michael Chen",
    "Sarah Williams",
  ];

  const appointmentTypes = [
    "General Checkup",
    "Follow-up Visit",
    "Consultation",
    "Lab Work",
    "Vaccination",
    "Physical Exam",
  ];

  const rooms = ["Room 101", "Room 102", "Room 201", "Room 202", "Room 203", "Room 204"];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Schedule Appointment</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="patient">Patient *</Label>
            <Select
              value={formData.patientId}
              onValueChange={(value) => handleChange("patientId", value)}
            >
              <SelectTrigger data-testid="select-patient">
                <SelectValue placeholder="Select patient" />
              </SelectTrigger>
              <SelectContent>
                {mockPatients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.name} ({patient.id})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleChange("date", e.target.value)}
                required
                data-testid="input-appointment-date"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time *</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => handleChange("time", e.target.value)}
                required
                data-testid="input-appointment-time"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Appointment Type *</Label>
            <Select
              value={formData.type}
              onValueChange={(value) => handleChange("type", value)}
            >
              <SelectTrigger data-testid="select-appointment-type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {appointmentTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="doctor">Doctor *</Label>
              <Select
                value={formData.doctor}
                onValueChange={(value) => handleChange("doctor", value)}
              >
                <SelectTrigger data-testid="select-doctor">
                  <SelectValue placeholder="Select doctor" />
                </SelectTrigger>
                <SelectContent>
                  {mockDoctors.map((doctor) => (
                    <SelectItem key={doctor} value={doctor}>
                      Dr. {doctor}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="room">Room</Label>
              <Select
                value={formData.room}
                onValueChange={(value) => handleChange("room", value)}
              >
                <SelectTrigger data-testid="select-room">
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent>
                  {rooms.map((room) => (
                    <SelectItem key={room} value={room}>
                      {room}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Additional notes for the appointment..."
              rows={3}
              data-testid="input-appointment-notes"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel-appointment"
            >
              Cancel
            </Button>
            <Button type="submit" data-testid="button-schedule-appointment">
              Schedule Appointment
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
