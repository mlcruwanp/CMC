import { BillingCard } from "../BillingCard";

export default function BillingCardExample() {
  // todo: remove mock functionality
  const mockInvoice = {
    id: "INV-2024-001",
    patientName: "Sarah Johnson",
    patientId: "P001",
    date: "Nov 28, 2025",
    dueDate: "Dec 28, 2025",
    amount: 250.0,
    description: "General consultation + Blood work",
    status: "pending" as const,
  };

  return (
    <BillingCard
      invoice={mockInvoice}
      onPay={(i) => console.log("Pay:", i.id)}
      onView={(i) => console.log("View:", i.id)}
    />
  );
}
