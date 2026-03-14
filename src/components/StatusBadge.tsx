import { STATUS_CONFIG } from "@/lib/utils";
export default function StatusBadge({ status }: { status: string }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG["upcoming"];
  return <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${config.color}`}><span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />{config.label}</span>;
}
