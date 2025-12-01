import { StatCard } from "../StatCard";
import { Users } from "lucide-react";

export default function StatCardExample() {
  return (
    <StatCard
      title="Total Patients"
      value={1284}
      icon={Users}
      trend={{ value: 12, isPositive: true }}
    />
  );
}
