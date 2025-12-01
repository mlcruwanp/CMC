import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BillingCard, Invoice } from "@/components/BillingCard";
import { SearchBar } from "@/components/SearchBar";
import { StatCard } from "@/components/StatCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, DollarSign, TrendingUp, AlertCircle, CheckCircle, Printer, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Billing() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [invoiceFormOpen, setInvoiceFormOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  // todo: remove mock functionality
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: "INV-2024-001", patientName: "Sarah Johnson", patientId: "P001", date: "Nov 28, 2025", dueDate: "Dec 28, 2025", amount: 250.00, description: "General consultation + Blood work", status: "pending" },
    { id: "INV-2024-002", patientName: "Michael Lee", patientId: "P012", date: "Nov 20, 2025", dueDate: "Dec 20, 2025", amount: 475.00, description: "X-Ray + Physical therapy", status: "overdue" },
    { id: "INV-2024-003", patientName: "James Brown", patientId: "P002", date: "Nov 25, 2025", dueDate: "Dec 25, 2025", amount: 150.00, description: "Follow-up consultation", status: "paid" },
    { id: "INV-2024-004", patientName: "Emily Davis", patientId: "P003", date: "Nov 22, 2025", dueDate: "Dec 22, 2025", amount: 320.00, description: "Vaccination + Lab tests", status: "pending" },
    { id: "INV-2024-005", patientName: "Maria Garcia", patientId: "P015", date: "Nov 15, 2025", dueDate: "Dec 15, 2025", amount: 890.00, description: "Surgery consultation + Pre-op tests", status: "paid" },
    { id: "INV-2024-006", patientName: "Robert Wilson", patientId: "P028", date: "Nov 10, 2025", dueDate: "Dec 10, 2025", amount: 175.00, description: "Prescription refill consultation", status: "overdue" },
  ]);

  const stats = [
    { title: "Total Revenue", value: "$12,450", icon: DollarSign, trend: { value: 15, isPositive: true } },
    { title: "Pending", value: "$720", icon: AlertCircle },
    { title: "Overdue", value: "$650", icon: TrendingUp, trend: { value: 5, isPositive: false } },
    { title: "Collected", value: "$11,080", icon: CheckCircle },
  ];

  const statusColors = {
    paid: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    pending: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    overdue: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  const filteredInvoices = invoices.filter((i) => {
    const matchesSearch =
      i.patientName.toLowerCase().includes(search.toLowerCase()) ||
      i.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handlePay = (invoice: Invoice) => {
    setInvoices((prev) =>
      prev.map((i) => (i.id === invoice.id ? { ...i, status: "paid" } : i))
    );
    toast({
      title: "Payment Recorded",
      description: `Payment for ${invoice.id} has been recorded.`,
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-billing-title">Billing</h1>
          <p className="text-muted-foreground">Manage invoices and payments</p>
        </div>
        <Button onClick={() => setInvoiceFormOpen(true)} data-testid="button-new-invoice">
          <Plus className="h-4 w-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <CardTitle>Invoices</CardTitle>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={viewMode === "cards" ? "secondary" : "ghost"}
                onClick={() => setViewMode("cards")}
              >
                Cards
              </Button>
              <Button
                size="sm"
                variant={viewMode === "table" ? "secondary" : "ghost"}
                onClick={() => setViewMode("table")}
              >
                Table
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search invoices..."
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-invoice-status">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {viewMode === "cards" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredInvoices.map((invoice) => (
                <BillingCard
                  key={invoice.id}
                  invoice={invoice}
                  onPay={handlePay}
                  onView={setSelectedInvoice}
                />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-mono">{invoice.id}</TableCell>
                      <TableCell>{invoice.patientName}</TableCell>
                      <TableCell className="max-w-[200px] truncate">{invoice.description}</TableCell>
                      <TableCell>{invoice.date}</TableCell>
                      <TableCell>{invoice.dueDate}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(invoice.amount)}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={statusColors[invoice.status]}>
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" onClick={() => setSelectedInvoice(invoice)}>
                            View
                          </Button>
                          {invoice.status !== "paid" && (
                            <Button size="sm" onClick={() => handlePay(invoice)}>
                              Pay
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={invoiceFormOpen} onOpenChange={setInvoiceFormOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create Invoice</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast({
                title: "Invoice Created",
                description: "The invoice has been created successfully.",
              });
              setInvoiceFormOpen(false);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="patient">Patient *</Label>
              <Select>
                <SelectTrigger data-testid="select-invoice-patient">
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="p1">Sarah Johnson</SelectItem>
                  <SelectItem value="p2">James Brown</SelectItem>
                  <SelectItem value="p3">Emily Davis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea id="description" placeholder="Services provided..." required data-testid="input-invoice-description" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount *</Label>
                <Input id="amount" type="number" step="0.01" required data-testid="input-invoice-amount" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date *</Label>
                <Input id="dueDate" type="date" required data-testid="input-due-date" />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setInvoiceFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="button-create-invoice">
                Create Invoice
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-lg font-semibold">{selectedInvoice.id}</p>
                  <Badge variant="secondary" className={statusColors[selectedInvoice.status]}>
                    {selectedInvoice.status}
                  </Badge>
                </div>
                <p className="text-3xl font-bold">{formatCurrency(selectedInvoice.amount)}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Patient</p>
                  <p className="font-medium">{selectedInvoice.patientName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Patient ID</p>
                  <p className="font-medium font-mono">{selectedInvoice.patientId}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Issue Date</p>
                  <p className="font-medium">{selectedInvoice.date}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Due Date</p>
                  <p className="font-medium">{selectedInvoice.dueDate}</p>
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Description</p>
                <p className="font-medium">{selectedInvoice.description}</p>
              </div>
            </div>
          )}
          <DialogFooter className="flex-wrap gap-2">
            <Button variant="outline" onClick={() => toast({ title: "Printing..." })}>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={() => toast({ title: "Downloading..." })}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            {selectedInvoice?.status !== "paid" && (
              <Button onClick={() => {
                if (selectedInvoice) handlePay(selectedInvoice);
                setSelectedInvoice(null);
              }}>
                Record Payment
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
