import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AppointmentCard, Appointment } from "@/components/AppointmentCard";
import { AppointmentForm } from "@/components/AppointmentForm";
import { SearchBar } from "@/components/SearchBar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Calendar as CalendarIcon, List, ChevronLeft, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Appointments() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [appointmentFormOpen, setAppointmentFormOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date());

  // todo: remove mock functionality
  const [appointments, setAppointments] = useState<Appointment[]>([
    { id: "A001", patientName: "John Smith", patientId: "P-2024-001", time: "9:00 AM", date: "Dec 1, 2025", type: "General Checkup", doctor: "Emily Carter", room: "Room 204", status: "scheduled" },
    { id: "A002", patientName: "Maria Garcia", patientId: "P-2024-015", time: "10:30 AM", date: "Dec 1, 2025", type: "Follow-up Visit", doctor: "Michael Chen", room: "Room 102", status: "confirmed" },
    { id: "A003", patientName: "Robert Wilson", patientId: "P-2024-028", time: "11:00 AM", date: "Dec 1, 2025", type: "Lab Work", doctor: "Sarah Williams", room: "Room 105", status: "scheduled" },
    { id: "A004", patientName: "Emily Davis", patientId: "P-2024-003", time: "2:00 PM", date: "Dec 1, 2025", type: "Consultation", doctor: "Emily Carter", room: "Room 201", status: "confirmed" },
    { id: "A005", patientName: "James Brown", patientId: "P-2024-002", time: "3:30 PM", date: "Dec 1, 2025", type: "Physical Exam", doctor: "Michael Chen", room: "Room 203", status: "completed" },
    { id: "A006", patientName: "Lisa Thompson", patientId: "P-2024-007", time: "9:30 AM", date: "Dec 2, 2025", type: "Vaccination", doctor: "Sarah Williams", room: "Room 101", status: "scheduled" },
    { id: "A007", patientName: "David Garcia", patientId: "P-2024-008", time: "11:00 AM", date: "Dec 2, 2025", type: "Follow-up Visit", doctor: "Emily Carter", room: "Room 204", status: "scheduled" },
    { id: "A008", patientName: "Jennifer Martinez", patientId: "P-2024-005", time: "2:30 PM", date: "Dec 2, 2025", type: "General Checkup", doctor: "Michael Chen", room: "Room 102", status: "cancelled" },
  ]);

  const handleConfirm = (appointment: Appointment) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointment.id ? { ...a, status: "confirmed" } : a))
    );
    toast({
      title: "Appointment Confirmed",
      description: `Appointment for ${appointment.patientName} has been confirmed.`,
    });
  };

  const handleCancel = (appointment: Appointment) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointment.id ? { ...a, status: "cancelled" } : a))
    );
    toast({
      title: "Appointment Cancelled",
      description: `Appointment for ${appointment.patientName} has been cancelled.`,
    });
  };

  const handleComplete = (appointment: Appointment) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointment.id ? { ...a, status: "completed" } : a))
    );
    toast({
      title: "Appointment Completed",
      description: `Appointment for ${appointment.patientName} marked as complete.`,
    });
  };

  const filteredAppointments = appointments.filter((a) => {
    const matchesSearch =
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.patientId.toLowerCase().includes(search.toLowerCase()) ||
      a.doctor.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const appointmentsByStatus = {
    scheduled: filteredAppointments.filter((a) => a.status === "scheduled"),
    confirmed: filteredAppointments.filter((a) => a.status === "confirmed"),
    completed: filteredAppointments.filter((a) => a.status === "completed"),
    cancelled: filteredAppointments.filter((a) => a.status === "cancelled"),
  };

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-appointments-title">Appointments</h1>
          <p className="text-muted-foreground">Manage and schedule patient appointments</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex border rounded-md">
            <Button
              size="sm"
              variant={viewMode === "list" ? "secondary" : "ghost"}
              className="rounded-r-none"
              onClick={() => setViewMode("list")}
              data-testid="button-list-view"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant={viewMode === "calendar" ? "secondary" : "ghost"}
              className="rounded-l-none"
              onClick={() => setViewMode("calendar")}
              data-testid="button-calendar-view"
            >
              <CalendarIcon className="h-4 w-4" />
            </Button>
          </div>
          <Button onClick={() => setAppointmentFormOpen(true)} data-testid="button-new-appointment">
            <Plus className="h-4 w-4 mr-2" />
            New Appointment
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by patient name, ID, or doctor..."
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-48" data-testid="select-appointment-status">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {viewMode === "list" ? (
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">All ({filteredAppointments.length})</TabsTrigger>
            <TabsTrigger value="scheduled" data-testid="tab-scheduled">Scheduled ({appointmentsByStatus.scheduled.length})</TabsTrigger>
            <TabsTrigger value="confirmed" data-testid="tab-confirmed">Confirmed ({appointmentsByStatus.confirmed.length})</TabsTrigger>
            <TabsTrigger value="completed" data-testid="tab-completed">Completed ({appointmentsByStatus.completed.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onConfirm={handleConfirm}
                  onCancel={handleCancel}
                  onComplete={handleComplete}
                />
              ))}
            </div>
          </TabsContent>

          {(["scheduled", "confirmed", "completed"] as const).map((status) => (
            <TabsContent key={status} value={status} className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {appointmentsByStatus[status].map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                    onComplete={handleComplete}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
            <CardTitle>Weekly Schedule</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => {
                  const prev = new Date(currentWeekStart);
                  prev.setDate(prev.getDate() - 7);
                  setCurrentWeekStart(prev);
                }}
                data-testid="button-prev-week"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium">
                Week of {currentWeekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </span>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => {
                  const next = new Date(currentWeekStart);
                  next.setDate(next.getDate() + 7);
                  setCurrentWeekStart(next);
                }}
                data-testid="button-next-week"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="min-w-[600px]">
                <div className="grid grid-cols-6 gap-2 mb-2">
                  <div className="text-sm font-medium text-muted-foreground">Time</div>
                  {weekDays.map((day) => (
                    <div key={day} className="text-sm font-medium text-center">{day}</div>
                  ))}
                </div>
                {timeSlots.map((time) => (
                  <div key={time} className="grid grid-cols-6 gap-2 border-t py-2">
                    <div className="text-sm text-muted-foreground">{time}</div>
                    {weekDays.map((day) => {
                      const hasAppointment = Math.random() > 0.7;
                      return (
                        <div
                          key={`${day}-${time}`}
                          className={`h-12 rounded-md border border-dashed flex items-center justify-center text-xs ${
                            hasAppointment ? "bg-primary/10 border-primary" : "hover:bg-muted/50"
                          }`}
                        >
                          {hasAppointment && (
                            <span className="text-primary font-medium">Booked</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <AppointmentForm
        open={appointmentFormOpen}
        onOpenChange={setAppointmentFormOpen}
        onSubmit={(data) => {
          toast({
            title: "Appointment Scheduled",
            description: `Appointment scheduled for ${data.date} at ${data.time}.`,
          });
        }}
      />
    </div>
  );
}
