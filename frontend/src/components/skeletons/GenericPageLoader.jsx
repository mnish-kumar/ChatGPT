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
    <div className="fixed inset-0 flex items-center justify-center bg-background">
      <PageSpinner />
    </div>
  );
};

export default PageLoader;