
'use client'
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function AdminDestinationsPage() {
    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Manage Destinations</h1>
                    <p className="text-muted-foreground">Add, edit, or remove destinations.</p>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Destination
                </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Placeholder for destination cards */}
                <Card>
                    <CardHeader>
                        <CardTitle>Sri Lanka</CardTitle>
                        <CardDescription>2 Packages</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Visible on homepage</p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" size="sm">Edit</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}
