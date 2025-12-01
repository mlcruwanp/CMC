import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, FileText, Stethoscope } from "lucide-react";
import { useState } from "react";

export interface MedicalRecord {
  id: string;
  date: string;
  type: "visit" | "diagnosis" | "procedure" | "lab_result";
  title: string;
  doctor: string;
  summary: string;
  details?: string;
  attachments?: number;
}

interface MedicalHistoryItemProps {
  record: MedicalRecord;
  onViewAttachments?: (record: MedicalRecord) => void;
}

export function MedicalHistoryItem({ record, onViewAttachments }: MedicalHistoryItemProps) {
  const [expanded, setExpanded] = useState(false);

  const typeColors = {
    visit: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    diagnosis: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    procedure: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    lab_result: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  };

  const typeLabels = {
    visit: "Visit",
    diagnosis: "Diagnosis",
    procedure: "Procedure",
    lab_result: "Lab Result",
  };

  return (
    <div className="relative pl-6 pb-6 last:pb-0">
      <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
      <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-primary" />

      <Card className="hover-elevate" data-testid={`card-medical-record-${record.id}`}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className={typeColors[record.type]}>
                  {typeLabels[record.type]}
                </Badge>
                <span className="text-xs text-muted-foreground">{record.date}</span>
              </div>
              <h4 className="font-medium mt-2">{record.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{record.summary}</p>
              <p className="text-xs text-muted-foreground mt-1">Dr. {record.doctor}</p>

              {expanded && record.details && (
                <div className="mt-3 p-3 bg-muted/50 rounded-md">
                  <p className="text-sm">{record.details}</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 flex-wrap">
            {record.details && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setExpanded(!expanded)}
                data-testid={`button-expand-${record.id}`}
              >
                {expanded ? (
                  <>
                    <ChevronUp className="h-3 w-3 mr-1" />
                    Less
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3 w-3 mr-1" />
                    More
                  </>
                )}
              </Button>
            )}
            {record.attachments && record.attachments > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onViewAttachments?.(record)}
                data-testid={`button-attachments-${record.id}`}
              >
                <FileText className="h-3 w-3 mr-1" />
                {record.attachments} files
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
