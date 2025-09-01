
import { AdminPackageCard } from "@/components/admin/admin-package-card";
import { Button } from "@/components/ui/button";
import { readPackages } from "@/lib/packages";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import slugify from "slugify";

type DestinationPackagesPageProps = {
    params: {
        destination: string;
    }
}

// Function to capitalize the first letter of a string
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default async function DestinationPackagesPage({ params }: DestinationPackagesPageProps) {
  const allPackages = await readPackages();

  const formattedDestination = params.destination.replace(/-/g, ' ');
  const destinationName = formattedDestination.split(' ').map(capitalize).join(' ');

  const packages = allPackages.filter(
    (p) => slugify(p.destination, { lower: true, strict: true }) === params.destination
  );

  if (!destinationName) {
      notFound();
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Tour Packages: {destinationName}</h1>
          <p className="text-muted-foreground">Manage your travel offerings for this destination.</p>
        </div>
        <Button asChild>
          <Link href={`/admin/packages/new?destination=${destinationName}`}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add New Package to {destinationName}
          </Link>
        </Button>
      </div>
      
      {packages.length > 0 ? (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {packages.map((pkg) => (
                <AdminPackageCard key={pkg.id} pkg={pkg} />
            ))}
        </div>
      ) : (
        <div className="text-center py-12 border-dashed border-2 rounded-lg">
            <h3 className="text-xl font-semibold">No Packages Found</h3>
            <p className="text-muted-foreground mt-2">Get started by adding a new package to {destinationName}.</p>
        </div>
      )}
    </div>
  );
}
