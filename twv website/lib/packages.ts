
import { promises as fs } from 'fs';
import path from 'path';

export type Package = {
  id: string;
  destination: string;
  title: string;
  description: string;
  prices: {
    threeStar: number;
    fourStar: number;
    fiveStar: number;
  };
  videoUrl: string;
  heroVideoUrl: string;
  createdAt: string;
  gallery: { url: string; hint: string }[];
  itinerary: {
    day: number;
    title:string;
    description: string;
    points: { value: string }[];
  }[];
  inclusions: { value: string }[];
  exclusions: { value: string }[];
};

const packagesFilePath = path.join(process.cwd(), 'src/lib/packages-data.json');

// This function now ensures it reads the file every time it's called.
async function getPackagesData(): Promise<Package[]> {
    try {
        const fileContent = await fs.readFile(packagesFilePath, 'utf8');
        return JSON.parse(fileContent) as Package[];
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            return []; // Return empty array if file doesn't exist
        }
        console.error("Could not read packages-data.json. Falling back to an empty array. Error:", error);
        return [];
    }
}

export async function readPackages(): Promise<Package[]> {
    return await getPackagesData();
}

export async function writePackages(packagesData: Package[]): Promise<void> {
    try {
        const data = JSON.stringify(packagesData, null, 2);
        await fs.writeFile(packagesFilePath, data, 'utf8');
    } catch (error) {
        console.error("Failed to write packages:", error);
        throw new Error("Could not save package data.");
    }
}


export async function getPackageById(id: string): Promise<Package | undefined> {
    const packages = await readPackages();
    return packages.find(pkg => pkg.id === id);
}

export async function getPackagesByDestination(destination: string): Promise<Package[]> {
    const packages = await readPackages();
    return packages.filter(pkg => pkg.destination === destination);
}

export async function getAllPackages(): Promise<Package[]> {
    return await readPackages();
}
