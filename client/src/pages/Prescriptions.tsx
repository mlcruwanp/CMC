import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PrescriptionCard, Prescription } from "@/components/PrescriptionCard";
import { SearchBar } from "@/components/SearchBar";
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
import { Plus, Pill } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Prescriptions() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [prescriptionFormOpen, setPrescriptionFormOpen] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  // todo: remove mock functionality
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
    { id: "RX001", medication: "Lisinopril", dosage: "10mg", frequency: "Once daily in the morning", prescribedDate: "Nov 15, 2025", refillsRemaining: 3, status: "active", doctor: "Michael Chen", patientName: "Sarah Johnson" },
    { id: "RX002", medication: "Metformin", dosage: "500mg", frequency: "Twice daily with meals", prescribedDate: "Nov 10, 2025", refillsRemaining: 5, status: "active", doctor: "Emily Carter", patientName: "James Brown" },
    { id: "RX003", medication: "Atorvastatin", dosage: "20mg", frequency: "Once daily at bedtime", prescribedDate: "Oct 28, 2025", refillsRemaining: 0, status: "refill_needed", doctor: "Sarah Williams", patientName: "Maria Garcia" },
    { id: "RX004", medication: "Omeprazole", dosage: "40mg", frequency: "Once daily before breakfast", prescribedDate: "Sep 15, 2025", refillsRemaining: 0, status: "expired", doctor: "Michael Chen", patientName: "Robert Wilson" },
    { id: "RX005", medication: "Amlodipine", dosage: "5mg", frequency: "Once daily", prescribedDate: "Nov 20, 2025", refillsRemaining: 6, status: "active", doctor: "Emily Carter", patientName: "Emily Davis" },
    { id: "RX006", medication: "Levothyroxine", dosage: "50mcg", frequency: "Once daily on empty stomach", prescribedDate: "Nov 1, 2025", refillsRemaining: 1, status: "refill_needed", doctor: "Sarah Williams", patientName: "Lisa Thompson" },
  ]);

  const filteredPrescriptions = prescriptions.filter((p) => {
    const matchesSearch =
      p.medication.toLowerCase().includes(search.toLowerCase()) ||
      p.patientName?.toLowerCase().includes(search.toLowerCase()) ||
      p.doctor.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRefill = (prescription: Prescription) => {
    setPrescriptions((prev) =>
      prev.map((p) =>
        p.id === prescription.id
          ? { ...p, refillsRemaining: p.refillsRemaining + 3, status: "active" }
          : p
      )
    );
    toast({
      title: "Refill Requested",
      description: `Refill request for ${prescription.medication} has been submitted.`,
    });
  };

  const handleView = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-prescriptions-title">Prescriptions</h1>
          <p className="text-muted-foreground">Manage patient medications and refills</p>
        </div>
        <Button onClick={() => setPrescriptionFormOpen(true)} data-testid="button-new-prescription">
          <Plus className="h-4 w-4 mr-2" />
          New Prescription
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by medication, patient, or doctor..."
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-48" data-testid="select-prescription-status">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="refill_needed">Refill Needed</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPrescriptions.map((prescription) => (
          <div key={prescription.id}>
            <p className="text-sm text-muted-foreground mb-2">{prescription.patientName}</p>
            <PrescriptionCard
              prescription={prescription}
              onRefill={handleRefill}
              onView={handleView}
            />
          </div>
        ))}
      </div>

      {filteredPrescriptions.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Pill className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No prescriptions found</h3>
            <p className="text-muted-foreground">
              {search || statusFilter !== "all"
                ? "Try adjusting your search or filters"
                : "No prescriptions have been created yet"}
            </p>
          </CardContent>
        </Card>
      )}

      <Dialog open={prescriptionFormOpen} onOpenChange={setPrescriptionFormOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>New Prescription</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast({
                title: "Prescription Created",
                description: "The prescription has been added successfully.",
              });
              setPrescriptionFormOpen(false);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="patient">Patient *</Label>
              <Select>
                <SelectTrigger data-testid="select-prescription-patient">
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="p1">Sarah Johnson</SelectItem>
                  <SelectItem value="p2">James Brown</SelectItem>
                  <SelectItem value="p3">Emily Davis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="medication">Medication *</Label>
                <Input id="medication" required data-testid="input-medication" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dosage">Dosage *</Label>
                <Input id="dosage" placeholder="e.g., 10mg" required data-testid="input-dosage" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency *</Label>
              <Input id="frequency" placeholder="e.g., Once daily in the morning" required data-testid="input-frequency" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="refills">Refills</Label>
                <Input id="refills" type="number" defaultValue={3} data-testid="input-refills" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (days)</Label>
                <Input id="duration" type="number" defaultValue={30} data-testid="input-duration" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" placeholder="Special instructions..." data-testid="input-prescription-notes" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setPrescriptionFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="button-create-prescription">
                Create Prescription
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedPrescription} onOpenChange={() => setSelectedPrescription(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Prescription Details</DialogTitle>
          </DialogHeader>
          {selectedPrescription && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Pill className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{selectedPrescription.medication}</h3>
                  <p className="text-muted-foreground">{selectedPrescription.dosage}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Frequency</p>
                  <p className="font-medium">{selectedPrescription.frequency}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Prescribed Date</p>
                  <p className="font-medium">{selectedPrescription.prescribedDate}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Prescribing Doctor</p>
                  <p className="font-medium">Dr. {selectedPrescription.doctor}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Refills Remaining</p>
                  <p className="font-medium">{selectedPrescription.refillsRemaining}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Patient</p>
                  <p className="font-medium">{selectedPrescription.patientName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <p className="font-medium capitalize">{selectedPrescription.status.replace("_", " ")}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedPrescription(null)}>
              Close
            </Button>
            {selectedPrescription?.status !== "expired" && (
              <Button onClick={() => {
                if (selectedPrescription) handleRefill(selectedPrescription);
                setSelectedPrescription(null);
              }}>
                Request Refill
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
