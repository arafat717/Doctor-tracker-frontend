import { Card } from "@/components/ui/card";
import React from "react";

const ErrorPage = () => {
  return (
    <div className="flex h-[60vh] w-full items-center justify-center p-4">
      <Card className="max-w-md w-full text-center p-6 border-red-200 bg-red-50/50 backdrop-blur-sm">
        <p className="text-sm font-medium text-red-600">
          Failed to load doctors directory. Please try again.
        </p>
      </Card>
    </div>
  );
};

export default ErrorPage;
