import { cn } from "@/lib/utils";
import { LoaderIcon } from "lucide-react";

function PageSpinner({ className, ...props }) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

const PageLoader = () => {
  return (
    <div className="flex items-center gap-4">
      <PageSpinner />
    </div>
  );
};

export default PageLoader;