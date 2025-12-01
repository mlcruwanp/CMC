import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { AppointmentCard, Appointment } from "@/components/AppointmentCard";
import { PatientCard, Patient } from "@/components/PatientCard";
import { BillingCard, Invoice } from "@/components/BillingCard";
import { PatientForm } from "@/components/PatientForm";
import { AppointmentForm } from "@/components/AppointmentForm";
import {
  Users,
  Calendar,
  DollarSign,
  Clock,
  Plus,
  ArrowRight,
} from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { toast } = useToast();
  const [patientFormOpen, setPatientFormOpen] = useState(false);
  const [appointmentFormOpen, setAppointmentFormOpen] = useState(false);

  // todo: remove mock functionality
  const stats = [
    {
      title: "Total Patients",
      value: 1284,
      icon: Users,
      trend: { value: 12, isPositive: true },
    },
    {
      title: "Today's Appointments",
      value: 24,
      icon: Calendar,
      trend: { value: 8, isPositive: true },
    },
    {
      title: "Pending Bills",
      value: "$15,420",
      icon: DollarSign,
      trend: { value: 3, isPositive: false },
    },
    {
      title: "Avg. Wait Time",
      value: "12 min",
      icon: Clock,
      description: "Last 7 days",
    },
  ];

  // todo: remove mock functionality
  const [todaysAppointments, setTodaysAppointments] = useState<Appointment[]>([
    {
      id: "A001",
      patientName: "John Smith",
      patientId: "P-2024-001",
      time: "9:00 AM",
      date: "Dec 1, 2025",
      type: "General Checkup",
      doctor: "Emily Carter",
      room: "Room 204",
      status: "scheduled",
    },
    {
      id: "A002",
      patientName: "Maria Garcia",
      patientId: "P-2024-015",
      time: "10:30 AM",
      date: "Dec 1, 2025",
      type: "Follow-up Visit",
      doctor: "Michael Chen",
      room: "Room 102",
      status: "confirmed",
    },
    {
      id: "A003",
      patientName: "Robert Wilson",
      patientId: "P-2024-028",
      time: "11:00 AM",
      date: "Dec 1, 2025",
      type: "Lab Work",
      doctor: "Sarah Williams",
      room: "Room 105",
      status: "scheduled",
    },
  ]);

  // todo: remove mock functionality
  const recentPatients: Patient[] = [
    {
      id: "P001",
      name: "Sarah Johnson",
      age: 34,
      gender: "Female",
      phone: "(555) 123-4567",
      email: "sarah.johnson@email.com",
      lastVisit: "Nov 28, 2025",
      status: "active",
    },
    {
      id: "P002",
      name: "James Brown",
      age: 52,
      gender: "Male",
      phone: "(555) 987-6543",
      email: "james.brown@email.com",
      lastVisit: "Nov 25, 2025",
      status: "critical",
    },
  ];

  // todo: remove mock functionality
  const pendingInvoices: Invoice[] = [
    {
      id: "INV-2024-001",
      patientName: "Sarah Johnson",
      patientId: "P001",
      date: "Nov 28, 2025",
      dueDate: "Dec 28, 2025",
      amount: 250.0,
      description: "General consultation + Blood work",
      status: "pending",
    },
    {
      id: "INV-2024-002",
      patientName: "Michael Lee",
      patientId: "P012",
      date: "Nov 20, 2025",
      dueDate: "Dec 20, 2025",
      amount: 475.0,
      description: "X-Ray + Physical therapy",
      status: "overdue",
    },
  ];

  const handleConfirmAppointment = (appointment: Appointment) => {
    setTodaysAppointments((prev) =>
      prev.map((a) =>
        a.id === appointment.id ? { ...a, status: "confirmed" } : a
      )
    );
    toast({
      title: "Appointment Confirmed",
      description: `Appointment for ${appointment.patientName} has been confirmed.`,
    });
  };

  const handleCancelAppointment = (appointment: Appointment) => {
    setTodaysAppointments((prev) =>
      prev.map((a) =>
        a.id === appointment.id ? { ...a, status: "cancelled" } : a
      )
    );
    toast({
      title: "Appointment Cancelled",
      description: `Appointment for ${appointment.patientName} has been cancelled.`,
    });
  };

  const handleCompleteAppointment = (appointment: Appointment) => {
    setTodaysAppointments((prev) =>
      prev.map((a) =>
        a.id === appointment.id ? { ...a, status: "completed" } : a
      )
    );
    toast({
      title: "Appointment Completed",
      description: `Appointment for ${appointment.patientName} has been marked as complete.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setAppointmentFormOpen(true)}
            data-testid="button-new-appointment"
          >
            <Calendar className="h-4 w-4 mr-2" />
            New Appointment
          </Button>
          <Button onClick={() => setPatientFormOpen(true)} data-testid="button-new-patient">
            <Plus className="h-4 w-4 mr-2" />
            New Patient
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            description={stat.description}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
            <CardTitle className="text-xl font-semibold">Today's Appointments</CardTitle>
            <Link href="/appointments">
              <Button variant="ghost" size="sm" data-testid="link-view-all-appointments">
                View All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {todaysAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onConfirm={handleConfirmAppointment}
                  onCancel={handleCancelAppointment}
                  onComplete={handleCompleteAppointment}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
            <CardTitle className="text-xl font-semibold">Pending Bills</CardTitle>
            <Link href="/billing">
              <Button variant="ghost" size="sm" data-testid="link-view-all-billing">
                View All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingInvoices.map((invoice) => (
              <BillingCard
                key={invoice.id}
                invoice={invoice}
                onPay={(i) => {
                  toast({
                    title: "Payment Processed",
                    description: `Payment for invoice ${i.id} is being processed.`,
                  });
                }}
                onView={(i) => console.log("View invoice:", i.id)}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
          <CardTitle className="text-xl font-semibold">Recent Patients</CardTitle>
          <Link href="/patients">
            <Button variant="ghost" size="sm" data-testid="link-view-all-patients">
              View All
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentPatients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                onView={(p) => console.log("View patient:", p.id)}
                onEdit={(p) => console.log("Edit patient:", p.id)}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <PatientForm
        open={patientFormOpen}
        onOpenChange={setPatientFormOpen}
        onSubmit={(data) => {
          toast({
            title: "Patient Registered",
            description: `${data.firstName} ${data.lastName} has been registered successfully.`,
          });
        }}
      />

      <AppointmentForm
        open={appointmentFormOpen}
        onOpenChange={setAppointmentFormOpen}
        onSubmit={(data) => {
          toast({
            title: "Appointment Scheduled",
            description: `Appointment has been scheduled for ${data.date} at ${data.time}.`,
          });
        }}
      />
    </div>
  );
}
