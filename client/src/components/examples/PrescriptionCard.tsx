import { PrescriptionCard } from "../PrescriptionCard";

export default function PrescriptionCardExample() {
  // todo: remove mock functionality
  const mockPrescription = {
    id: "RX001",
    medication: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily in the morning",
    prescribedDate: "Nov 15, 2025",
    refillsRemaining: 3,
    status: "active" as const,
    doctor: "Michael Chen",
  };

  return (
    <PrescriptionCard
      prescription={mockPrescription}
      onRefill={(p) => console.log("Refill:", p.id)}
      onView={(p) => console.log("View:", p.id)}
    />
  );
}
