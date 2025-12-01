import { AppointmentCard } from "../AppointmentCard";

export default function AppointmentCardExample() {
  // todo: remove mock functionality
  const mockAppointment = {
    id: "A001",
    patientName: "John Smith",
    patientId: "P-2024-001",
    time: "9:00 AM",
    date: "Dec 1, 2025",
    type: "General Checkup",
    doctor: "Emily Carter",
    room: "Room 204",
    status: "scheduled" as const,
  };

  return (
    <AppointmentCard
      appointment={mockAppointment}
      onConfirm={(a) => console.log("Confirm:", a.id)}
      onCancel={(a) => console.log("Cancel:", a.id)}
    />
  );
}
