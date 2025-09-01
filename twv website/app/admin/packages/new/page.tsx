
'use client';

import { AddPackageForm } from "@/components/admin/add-package-form";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function NewPackagePageContent() {
  const searchParams = useSearchParams();
  const destination = searchParams.get('destination');
  
  if (!destination) {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold">Error</h1>
            <p className="text-muted-foreground mt-2">No destination specified. Please go back to the packages page and add a package from a specific destination.</p>
        </div>
    )
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
            <h1 className="text-3xl font-bold">Add New Tour Package</h1>
            <p className="text-muted-foreground">Creating a new package for <strong>{destination}</strong></p>
        </div>
      </div>
      <AddPackageForm destination={destination} />
    </div>
  );
}


export default function NewPackagePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <NewPackagePageContent />
        </Suspense>
    )
}
