import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Receipt, Calendar, CreditCard } from "lucide-react";

export interface Invoice {
  id: string;
  patientName: string;
  patientId: string;
  date: string;
  dueDate: string;
  amount: number;
  description: string;
  status: "paid" | "pending" | "overdue";
}

interface BillingCardProps {
  invoice: Invoice;
  onPay?: (invoice: Invoice) => void;
  onView?: (invoice: Invoice) => void;
}

export function BillingCard({ invoice, onPay, onView }: BillingCardProps) {
  const statusColors = {
    paid: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    pending: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    overdue: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-invoice-${invoice.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Receipt className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-medium">{invoice.patientName}</h4>
              <p className="text-xs text-muted-foreground font-mono">{invoice.id}</p>
            </div>
          </div>
          <Badge variant="secondary" className={statusColors[invoice.status]}>
            {invoice.status}
          </Badge>
        </div>

        <div className="mt-3 space-y-2">
          <p className="text-sm text-muted-foreground">{invoice.description}</p>
          <p className="text-2xl font-semibold">{formatCurrency(invoice.amount)}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Issued: {invoice.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Due: {invoice.dueDate}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={() => onView?.(invoice)}
            data-testid={`button-view-invoice-${invoice.id}`}
          >
            View Invoice
          </Button>
          {invoice.status !== "paid" && (
            <Button
              size="sm"
              onClick={() => onPay?.(invoice)}
              data-testid={`button-pay-${invoice.id}`}
            >
              <CreditCard className="h-3 w-3 mr-1" />
              Pay
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
