
"use client";

import Image from "next/image";
import { format } from "date-fns";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Package } from "@/lib/packages";
import { Badge } from "../ui/badge";

export function AdminPackageCard({ pkg }: { pkg: Package }) {
  const lowestPrice = Math.min(pkg.prices.threeStar, pkg.prices.fourStar, pkg.prices.fiveStar);
  
  return (
    <Card className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg">
      <CardHeader className="p-0 relative">
        <Image
          alt={pkg.title}
          className="aspect-video w-full object-cover"
          height="180"
          src={pkg.gallery[0]?.url || "https://placehold.co/320x180.png"}
          width="320"
          data-ai-hint={pkg.gallery[0]?.hint || "travel landscape"}
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-bold leading-tight">{pkg.title}</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">
          Created: {format(new Date(pkg.createdAt), "dd MMM, yyyy")}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <Badge variant="secondary">From ${lowestPrice.toLocaleString()}</Badge>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-haspopup="true" size="icon" variant="ghost">
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}
