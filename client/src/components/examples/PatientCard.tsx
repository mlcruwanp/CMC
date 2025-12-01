import { PatientCard } from "../PatientCard";

export default function PatientCardExample() {
  // todo: remove mock functionality
  const mockPatient = {
    id: "P001",
    name: "Sarah Johnson",
    age: 34,
    gender: "Female",
    phone: "(555) 123-4567",
    email: "sarah.johnson@email.com",
    lastVisit: "Nov 28, 2025",
    status: "active" as const,
  };

  return (
    <PatientCard
      patient={mockPatient}
      onView={(p) => console.log("View:", p.name)}
      onEdit={(p) => console.log("Edit:", p.name)}
      onDelete={(p) => console.log("Delete:", p.name)}
    />
  );
}
