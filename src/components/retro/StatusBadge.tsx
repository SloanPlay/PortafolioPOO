interface StatusBadgeProps {
  status: "online" | "completed" | "success" | "ready";
  label?: string;
}

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const colors = {
    online: "bg-green-terminal/20 text-green-terminal",
    completed: "bg-green-dim/20 text-green-dim",
    success: "bg-green-terminal/20 text-green-terminal",
    ready: "bg-green-dim/20 text-green-dim",
  };

  const dots = {
    online: "bg-green-terminal",
    completed: "bg-green-dim",
    success: "bg-green-terminal",
    ready: "bg-green-dim",
  };

  const labels = {
    online: "ONLINE",
    completed: "COMPLETED",
    success: "BUILD SUCCESS",
    ready: "READY",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-mono ${colors[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
      {label || labels[status]}
    </span>
  );
}
