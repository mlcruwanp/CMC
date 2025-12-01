import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MedicalHistoryItem, MedicalRecord } from "@/components/MedicalHistoryItem";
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
import { Plus, FileText, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PatientWithRecords {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  allergies: string[];
  records: MedicalRecord[];
}

export default function MedicalRecords() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<PatientWithRecords | null>(null);
  const [recordFormOpen, setRecordFormOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState("all");

  // todo: remove mock functionality
  const patients: PatientWithRecords[] = [
    {
      id: "P-2024-001",
      name: "Sarah Johnson",
      age: 34,
      gender: "Female",
      bloodType: "A+",
      allergies: ["Penicillin", "Peanuts"],
      records: [
        { id: "MR001", date: "Nov 28, 2025", type: "visit", title: "General Checkup", doctor: "Emily Carter", summary: "Routine annual checkup. All vitals normal.", details: "Blood pressure: 120/80. Heart rate: 72 bpm. No concerns noted.", attachments: 1 },
        { id: "MR002", date: "Nov 15, 2025", type: "lab_result", title: "Blood Work Results", doctor: "Lab Services", summary: "Complete blood count and metabolic panel.", details: "All values within normal range. Cholesterol slightly elevated.", attachments: 2 },
        { id: "MR003", date: "Oct 20, 2025", type: "diagnosis", title: "Seasonal Allergies", doctor: "Michael Chen", summary: "Diagnosed with seasonal allergic rhinitis.", details: "Prescribed antihistamines. Follow-up in 4 weeks if symptoms persist." },
      ],
    },
    {
      id: "P-2024-002",
      name: "James Brown",
      age: 52,
      gender: "Male",
      bloodType: "O-",
      allergies: ["Sulfa drugs"],
      records: [
        { id: "MR004", date: "Nov 25, 2025", type: "visit", title: "Cardiac Follow-up", doctor: "Sarah Williams", summary: "Follow-up for hypertension management.", details: "Blood pressure improved. Continuing current medication regimen." },
        { id: "MR005", date: "Nov 10, 2025", type: "procedure", title: "ECG Test", doctor: "Sarah Williams", summary: "Routine electrocardiogram.", details: "Normal sinus rhythm. No abnormalities detected.", attachments: 1 },
      ],
    },
    {
      id: "P-2024-003",
      name: "Emily Davis",
      age: 28,
      gender: "Female",
      bloodType: "B+",
      allergies: [],
      records: [
        { id: "MR006", date: "Nov 22, 2025", type: "visit", title: "Wellness Visit", doctor: "Emily Carter", summary: "Annual wellness exam.", details: "Patient in good health. Vaccinations up to date." },
      ],
    },
  ];

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase();

  const filteredRecords = selectedPatient?.records.filter(
    (r) => typeFilter === "all" || r.type === typeFilter
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-records-title">Medical Records</h1>
          <p className="text-muted-foreground">View and manage patient medical history</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Patients</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search patients..."
            />
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {filteredPatients.map((patient) => (
                <Card
                  key={patient.id}
                  className={`hover-elevate cursor-pointer ${
                    selectedPatient?.id === patient.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedPatient(patient)}
                  data-testid={`card-patient-select-${patient.id}`}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {getInitials(patient.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{patient.name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{patient.id}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {patient.records.length} records
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          {selectedPatient ? (
            <>
              <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 flex-wrap">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                      {getInitials(selectedPatient.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-semibold">{selectedPatient.name}</h2>
                    <p className="text-muted-foreground">
                      {selectedPatient.age} yrs, {selectedPatient.gender} | Blood Type: {selectedPatient.bloodType}
                    </p>
                    {selectedPatient.allergies.length > 0 && (
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-sm text-red-600 dark:text-red-400 font-medium">Allergies:</span>
                        {selectedPatient.allergies.map((allergy) => (
                          <Badge key={allergy} variant="destructive" className="text-xs">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <Button onClick={() => setRecordFormOpen(true)} data-testid="button-add-record">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Record
                </Button>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-48" data-testid="select-record-type">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="visit">Visits</SelectItem>
                      <SelectItem value="diagnosis">Diagnoses</SelectItem>
                      <SelectItem value="procedure">Procedures</SelectItem>
                      <SelectItem value="lab_result">Lab Results</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-0">
                  {filteredRecords?.map((record) => (
                    <MedicalHistoryItem
                      key={record.id}
                      record={record}
                      onViewAttachments={(r) => toast({ title: `Viewing ${r.attachments} attachments` })}
                    />
                  ))}
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="p-12 text-center">
              <User className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-medium mb-2">Select a Patient</h3>
              <p className="text-muted-foreground">
                Choose a patient from the list to view their medical records
              </p>
            </CardContent>
          )}
        </Card>
      </div>

      <Dialog open={recordFormOpen} onOpenChange={setRecordFormOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add Medical Record</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast({
                title: "Record Added",
                description: "The medical record has been added successfully.",
              });
              setRecordFormOpen(false);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="recordType">Record Type *</Label>
              <Select>
                <SelectTrigger data-testid="select-new-record-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="visit">Visit</SelectItem>
                  <SelectItem value="diagnosis">Diagnosis</SelectItem>
                  <SelectItem value="procedure">Procedure</SelectItem>
                  <SelectItem value="lab_result">Lab Result</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" required data-testid="input-record-title" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="summary">Summary *</Label>
              <Input id="summary" required data-testid="input-record-summary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">Details</Label>
              <Textarea id="details" rows={4} data-testid="input-record-details" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="attachments">Attachments</Label>
              <Input id="attachments" type="file" multiple data-testid="input-record-attachments" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setRecordFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="button-save-record">
                Save Record
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
