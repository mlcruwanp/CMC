import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pill, RefreshCw, Calendar } from "lucide-react";

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  prescribedDate: string;
  refillsRemaining: number;
  status: "active" | "expired" | "refill_needed";
  doctor: string;
  patientName?: string;
}

interface PrescriptionCardProps {
  prescription: Prescription;
  onRefill?: (prescription: Prescription) => void;
  onView?: (prescription: Prescription) => void;
}

export function PrescriptionCard({ prescription, onRefill, onView }: PrescriptionCardProps) {
  const statusColors = {
    active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    expired: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
    refill_needed: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
  };

  const statusLabels = {
    active: "Active",
    expired: "Expired",
    refill_needed: "Refill Needed",
  };

  return (
    <Card className="hover-elevate" data-testid={`card-prescription-${prescription.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Pill className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-medium">{prescription.medication}</h4>
              <p className="text-sm text-muted-foreground">{prescription.dosage}</p>
            </div>
          </div>
          <Badge variant="secondary" className={statusColors[prescription.status]}>
            {statusLabels[prescription.status]}
          </Badge>
        </div>

        <div className="mt-3 space-y-2 text-sm">
          <p className="text-muted-foreground">{prescription.frequency}</p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>Prescribed: {prescription.prescribedDate}</span>
          </div>
          <p className="text-xs text-muted-foreground">By Dr. {prescription.doctor}</p>
          <p className="text-xs font-medium">
            {prescription.refillsRemaining} refills remaining
          </p>
        </div>

        <div className="mt-3 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={() => onView?.(prescription)}
            data-testid={`button-view-prescription-${prescription.id}`}
          >
            View Details
          </Button>
          {prescription.status !== "expired" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onRefill?.(prescription)}
              data-testid={`button-refill-${prescription.id}`}
            >
              <RefreshCw className="h-3 w-3" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
