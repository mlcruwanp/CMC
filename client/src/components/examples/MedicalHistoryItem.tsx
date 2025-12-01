import { MedicalHistoryItem } from "../MedicalHistoryItem";

export default function MedicalHistoryItemExample() {
  // todo: remove mock functionality
  const mockRecord = {
    id: "MR001",
    date: "Nov 15, 2025",
    type: "visit" as const,
    title: "Annual Physical Examination",
    doctor: "Emily Carter",
    summary: "Routine annual checkup. All vitals within normal range.",
    details: "Blood pressure: 120/80 mmHg. Heart rate: 72 bpm. Temperature: 98.6F. Weight: 165 lbs. Height: 5'10\". Patient reports no significant health concerns. Recommended continued exercise and balanced diet.",
    attachments: 2,
  };

  return (
    <MedicalHistoryItem
      record={mockRecord}
      onViewAttachments={(r) => console.log("View attachments:", r.id)}
    />
  );
}
