
"use server";

import { z } from "zod";
import { revalidatePath } from 'next/cache';
import slugify from 'slugify';
import { readPackages, writePackages } from '@/lib/packages';
import { writeFile } from 'fs/promises';
import path from 'path';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  mobile: z.string().min(10, "A valid mobile number is required."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export type ContactState = {
  errors?: {
    name?: string[];
    email?: string[];
    mobile?: string[];
    message?: string[];
  };
  message?: string | null;
};


export async function submitContactForm(prevState: ContactState, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    mobile: formData.get("mobile"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below and try again.",
    };
  }
  
  // Here you would typically send an email or save to a database.
  // For this example, we'll just log it and return a success message.
  console.log("New contact form submission:", validatedFields.data);

  return {
    message: "Thank you! Your message has been sent successfully.",
  };
}


const bookingSchema = z.object({
  destination: z.string({ required_error: "Destination is required."}).min(1, "Destination is required."),
  adults: z.string(),
  children: z.string(),
  childAges: z.array(z.string()).optional(),
  nights: z.string({ required_error: "Number of nights is required."}).min(1, "Number of nights is required."),
  travelDates: z.string({ required_error: "Travel dates are required."}).min(1, "Travel dates is required."),
  hotelCategory: z.string({ required_error: "Hotel category is required."}).min(1, "Hotel category is required."),
  mealPlan: z.string({ required_error: "Meal plan is required."}).min(1, "Meal plan is required."),
  email: z.string({ required_error: "Email is required."}).email("Please enter a valid email address."),
  mobile: z.string({ required_error: "Mobile number is required."}).min(10, "A valid mobile number is required."),
  country: z.string({ required_error: "Country is required."}).min(1, "Country is required."),
  city: z.string({ required_error: "City is required."}).min(1, "City is required."),
  specialRequest: z.string().optional(),
});

export type BookingState = {
  errors?: {
    [key: string]: string[] | undefined;
  };
  message?: string | null;
  success?: boolean;
}

export async function submitBookingForm(prevState: BookingState, formData: FormData): Promise<BookingState> {
  const data = {
    destination: formData.get("destination"),
    adults: formData.get("adults"),
    children: formData.get("children"),
    childAges: formData.getAll("childAges"),
    nights: formData.get("nights"),
    travelDates: formData.get("travelDates"),
    hotelCategory: formData.get("hotelCategory"),
    mealPlan: formData.get("mealPlan"),
    email: formData.get("email"),
    mobile: formData.get("mobile"),
    country: formData.get("country"),
    city: formData.get("city"),
    specialRequest: formData.get("specialRequest"),
  };

  const validatedFields = bookingSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below and try again.",
      success: false,
    };
  }

  // Integration point for sending data to your systems.
  console.log("New booking request received:", validatedFields.data);

  // TODO: Implement email notification to the business.
  // Example: await sendEmail({ to: "your-business-email@example.com", subject: "New Tour Request", body: JSON.stringify(validatedFields.data) });
  console.log("TODO: Send booking details via Email to business.", validatedFields.data);

  // TODO: Implement WhatsApp notification to the business.
  // You would use a WhatsApp Business API provider for this.
  // Example: await sendWhatsAppMessage({ to: "your-business-whatsapp-number", body: `New tour request for ${validatedFields.data.destination}` });
  console.log("TODO: Send booking details via WhatsApp to business.", validatedFields.data);


  return {
    message: "Your request has been received! We will get back to you soon with your personalized, special-rate offer.",
    success: true,
  };
}


const packageSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  destination: z.string().min(1, "Destination is required."),
  description: z.string().min(10, "Description is required."),
  prices: z.object({
    threeStar: z.coerce.number().min(0, "Price must be a positive number."),
    fourStar: z.coerce.number().min(0, "Price must be a positive number."),
    fiveStar: z.coerce.number().min(0, "Price must be a positive number."),
  }),
  videoUrl: z.string().url().optional().or(z.literal('')),
  heroVideoUrl: z.string().url().optional().or(z.literal('')),
  gallery: z.string(),
  itinerary: z.string(),
  inclusions: z.string(),
  exclusions: z.string(),
});

export type AddPackageState = {
  message: string;
  success: boolean;
};

// Helper function to handle file uploads
async function handleFileUpload(file: File): Promise<string> {
    if (!file || file.size === 0) {
      throw new Error("Invalid file provided for upload.");
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `${Date.now()}-${file.name.replace(/\s/g, '_')}`;
    const publicPath = path.join(process.cwd(), 'public', 'uploads', filename);
    await writeFile(publicPath, buffer);
    return `/uploads/${filename}`;
}

async function savePackage(formData: FormData) {
     const validatedFields = packageSchema.safeParse({
      title: formData.get("title"),
      destination: formData.get("destination"),
      description: formData.get("description"),
      prices: {
        threeStar: formData.get("prices.threeStar"),
        fourStar: formData.get("prices.fourStar"),
        fiveStar: formData.get("prices.fiveStar"),
      },
      videoUrl: formData.get("videoUrl"),
      heroVideoUrl: formData.get("heroVideoUrl"),
      gallery: formData.get("gallery"),
      itinerary: formData.get("itinerary"),
      inclusions: formData.get("inclusions"),
      exclusions: formData.get("exclusions"),
    });

    if (!validatedFields.success) {
        console.error(validatedFields.error.flatten().fieldErrors);
        throw new Error("Invalid form data. Please check the fields and try again.");
    }

    const videoFile = formData.get("videoFile") as File | null;
    let videoUrl = validatedFields.data.videoUrl;
    if (videoFile && videoFile.size > 0) {
        videoUrl = await handleFileUpload(videoFile);
    }
    
    const heroVideoFile = formData.get("heroVideoFile") as File | null;
    let heroVideoUrl = validatedFields.data.heroVideoUrl;
    if (heroVideoFile && heroVideoFile.size > 0) {
        heroVideoUrl = await handleFileUpload(heroVideoFile);
    }

    const galleryItems = JSON.parse(validatedFields.data.gallery || '[]');
    for (let i = 0; i < galleryItems.length; i++) {
        const file = formData.get(`gallery.${i}.file`) as File | null;
        if (file && file.size > 0) {
            galleryItems[i].url = await handleFileUpload(file);
        }
    }
    
    const currentPackages = await readPackages();

    const newPackageData = {
      ...validatedFields.data,
      videoUrl: videoUrl,
      heroVideoUrl: heroVideoUrl,
      createdAt: new Date().toISOString(),
      gallery: galleryItems.map(item => ({ url: item.url, hint: item.hint })),
      itinerary: JSON.parse(validatedFields.data.itinerary || '[]'),
      inclusions: JSON.parse(validatedFields.data.inclusions || '[]'),
      exclusions: JSON.parse(validatedFields.data.exclusions || '[]'),
    };

    const newPackages = [...currentPackages, {
      ...newPackageData,
      id: slugify(newPackageData.title, { lower: true, strict: true })
    }];
    
    await writePackages(newPackages);

    revalidatePath("/admin/packages", "layout");
    revalidatePath("/", "layout");
    revalidatePath("/destinations", "layout");
    revalidatePath(`/destinations/${slugify(newPackageData.destination, { lower: true, strict: true })}`, "layout");
    revalidatePath(`/admin/packages/${slugify(newPackageData.destination, { lower: true, strict: true })}`, "layout");
}

export async function addPackage(
  prevState: AddPackageState,
  formData: FormData
): Promise<AddPackageState> {
  try {
    await savePackage(formData);
    return { message: "Package added successfully!", success: true };
  } catch (error) {
    console.error(error);
    return {
      message:
        error instanceof Error
          ? error.message
          : "An unknown error occurred.",
      success: false,
    };
  }
}
