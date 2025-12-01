import { AppointmentForm } from "../AppointmentForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function AppointmentFormExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Schedule Appointment</Button>
      <AppointmentForm
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => console.log("Submit:", data)}
      />
    </>
  );
}
