
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Destination = {
  id: string;
  name: string;
  description: string;
};

type AdminDestinationCardProps = {
  destination: Destination;
  packageCount: number;
};

export function AdminDestinationCard({ destination, packageCount }: AdminDestinationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{destination.name}</CardTitle>
        <CardDescription>{packageCount} tour packages</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button asChild>
          <Link href={`/admin/packages/${destination.id}`}>Manage Packages</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
