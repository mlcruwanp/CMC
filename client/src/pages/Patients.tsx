import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SearchBar } from "@/components/SearchBar";
import { PatientForm } from "@/components/PatientForm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, MoreVertical, Eye, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PatientData {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  lastVisit: string;
  status: "active" | "inactive" | "critical";
}

export default function Patients() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [patientFormOpen, setPatientFormOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<PatientData | null>(null);

  // todo: remove mock functionality
  const [patients, setPatients] = useState<PatientData[]>([
    { id: "P-2024-001", name: "Sarah Johnson", age: 34, gender: "Female", phone: "(555) 123-4567", email: "sarah.johnson@email.com", lastVisit: "Nov 28, 2025", status: "active" },
    { id: "P-2024-002", name: "James Brown", age: 52, gender: "Male", phone: "(555) 987-6543", email: "james.brown@email.com", lastVisit: "Nov 25, 2025", status: "critical" },
    { id: "P-2024-003", name: "Emily Davis", age: 28, gender: "Female", phone: "(555) 456-7890", email: "emily.davis@email.com", lastVisit: "Nov 22, 2025", status: "active" },
    { id: "P-2024-004", name: "Michael Wilson", age: 45, gender: "Male", phone: "(555) 321-0987", email: "m.wilson@email.com", lastVisit: "Nov 15, 2025", status: "inactive" },
    { id: "P-2024-005", name: "Jennifer Martinez", age: 39, gender: "Female", phone: "(555) 654-3210", email: "j.martinez@email.com", lastVisit: "Nov 10, 2025", status: "active" },
    { id: "P-2024-006", name: "Robert Anderson", age: 67, gender: "Male", phone: "(555) 789-0123", email: "r.anderson@email.com", lastVisit: "Oct 30, 2025", status: "critical" },
    { id: "P-2024-007", name: "Lisa Thompson", age: 31, gender: "Female", phone: "(555) 234-5678", email: "l.thompson@email.com", lastVisit: "Oct 28, 2025", status: "active" },
    { id: "P-2024-008", name: "David Garcia", age: 55, gender: "Male", phone: "(555) 876-5432", email: "d.garcia@email.com", lastVisit: "Oct 20, 2025", status: "inactive" },
  ]);

  const statusColors = {
    active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    inactive: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
    critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase();

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.id.toLowerCase().includes(search.toLowerCase()) ||
      patient.phone.includes(search) ||
      patient.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || patient.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (patient: PatientData) => {
    setPatients((prev) => prev.filter((p) => p.id !== patient.id));
    toast({
      title: "Patient Deleted",
      description: `${patient.name} has been removed from the system.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-patients-title">Patients</h1>
          <p className="text-muted-foreground">Manage patient records and information</p>
        </div>
        <Button onClick={() => setPatientFormOpen(true)} data-testid="button-add-patient">
          <Plus className="h-4 w-4 mr-2" />
          Add Patient
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search patients by name, ID, phone, or email..."
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-status-filter">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Patient ID</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.map((patient) => (
                  <TableRow key={patient.id} data-testid={`row-patient-${patient.id}`}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                            {getInitials(patient.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{patient.name}</p>
                          <p className="text-xs text-muted-foreground">{patient.gender}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">{patient.id}</span>
                    </TableCell>
                    <TableCell>{patient.age} yrs</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{patient.phone}</p>
                        <p className="text-muted-foreground truncate max-w-[150px]">{patient.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>{patient.lastVisit}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={statusColors[patient.status]}>
                        {patient.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost" data-testid={`button-actions-${patient.id}`}>
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem data-testid={`menu-view-${patient.id}`}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setEditingPatient(patient);
                              setPatientFormOpen(true);
                            }}
                            data-testid={`menu-edit-${patient.id}`}
                          >
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(patient)}
                            className="text-destructive"
                            data-testid={`menu-delete-${patient.id}`}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <p data-testid="text-patient-count">
              Showing {filteredPatients.length} of {patients.length} patients
            </p>
          </div>
        </CardContent>
      </Card>

      <PatientForm
        open={patientFormOpen}
        onOpenChange={(open) => {
          setPatientFormOpen(open);
          if (!open) setEditingPatient(null);
        }}
        onSubmit={(data) => {
          if (editingPatient) {
            toast({
              title: "Patient Updated",
              description: `${data.firstName} ${data.lastName}'s information has been updated.`,
            });
          } else {
            toast({
              title: "Patient Registered",
              description: `${data.firstName} ${data.lastName} has been added to the system.`,
            });
          }
        }}
        mode={editingPatient ? "edit" : "create"}
        initialData={
          editingPatient
            ? {
                firstName: editingPatient.name.split(" ")[0],
                lastName: editingPatient.name.split(" ").slice(1).join(" "),
                phone: editingPatient.phone,
                email: editingPatient.email,
              }
            : undefined
        }
      />
    </div>
  );
}
