import { PatientForm } from "../PatientForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function PatientFormExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Patient Form</Button>
      <PatientForm
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => console.log("Submit:", data)}
        mode="create"
      />
    </>
  );
}
