import { memo } from "react";
import { cn } from "../../lib/utils";

const statusStyles = {
  published: "bg-success/10 text-success",
  draft: "bg-muted text-muted-foreground",
  pending: "bg-warning/10 text-warning",
  confirmed: "bg-info/10 text-info",
  completed: "bg-success/10 text-success",
  cancelled: "bg-destructive/10 text-destructive",
  new: "bg-primary/10 text-primary",
  responded: "bg-success/10 text-success",
};

export const StatusBadge = memo(function StatusBadge({
  status,
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
        statusStyles[status] || "bg-muted text-muted-foreground"
      )}
    >
      {status}
    </span>
  );
});