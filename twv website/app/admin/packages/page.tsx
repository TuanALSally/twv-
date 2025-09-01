
import Link from "next/link";
import { readPackages } from "@/lib/packages";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import slugify from "slugify";

export default async function PackagesPage() {
  const packages = await readPackages();
  const destinations = Array.from(new Set(packages.map((p) => p.destination)));

  const destinationCounts: { [key: string]: number } = {};
  packages.forEach(pkg => {
    destinationCounts[pkg.destination] = (destinationCounts[pkg.destination] || 0) + 1;
  });

  const hardcodedDestinations = [
    { id: "sri-lanka", name: "Sri Lanka" },
    { id: "bali", name: "Bali" },
    { id: "maldives", name: "Maldives" },
    { id: "uae", name: "UAE" },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Tour Packages</h1>
          <p className="text-muted-foreground">
            Select a destination to manage its tour packages.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {hardcodedDestinations.map((dest) => (
          <Link
            href={`/admin/packages/${slugify(dest.name, { lower: true, strict: true })}`}
            key={dest.id}
            className="block group"
          >
            <Card className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full">
              <CardHeader>
                <CardTitle className="text-xl font-bold leading-tight">
                  {dest.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">
                  Manage all tour packages for {dest.name}.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between items-center bg-muted/50">
                 <Badge variant="secondary" className="flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    <span>{destinationCounts[dest.name] || 0} Packages</span>
                </Badge>
                <div className="flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  Manage <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
