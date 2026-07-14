import { memo } from "react";

export const PageHeader = memo(function PageHeader({
  title,
  description,
  action,
}) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          {title}
        </h1>

        {description && (
          <p className="text-sm text-muted-foreground mt-1">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
});