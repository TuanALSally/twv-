
'use client';

import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle, Trash2, Loader2, UploadCloud, Star } from 'lucide-react';
import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { addPackage, type AddPackageState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const fileSchema = z.union([
    z.custom<FileList>(val => val instanceof FileList, "Invalid file list").optional(),
    z.custom<File>(val => val instanceof File, "Invalid file").optional(),
    z.null(),
    z.undefined()
]);

const galleryItemSchema = z.object({
  url: z.string().optional().or(z.literal('')),
  file: fileSchema.optional(),
  hint: z.string().min(2, "Hint must be at least 2 characters.").max(40, "Hint cannot be more than two words"),
}).refine(data => data.url || (data.file && (data.file as FileList).length > 0 && (data.file as FileList)[0].size > 0), {
  message: "Each gallery item must have either a URL or an uploaded file.",
  path: ["file"],
});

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
  videoFile: fileSchema,
  heroVideoUrl: z.string().url().optional().or(z.literal('')),
  heroVideoFile: fileSchema,
  createdAt: z.string().optional(),
  gallery: z.array(galleryItemSchema).min(1, "At least one gallery image is required."),
  itinerary: z.array(z.object({
    day: z.coerce.number(),
    title: z.string().min(3, "Itinerary title is required."),
    description: z.string().min(10, "Itinerary description is required."),
    points: z.array(z.object({
      value: z.string().min(3, "Point cannot be empty.")
    })).min(1, "At least one point is required."),
  })).min(1, "At least one itinerary day is required.").max(30),
  inclusions: z.array(z.object({ value: z.string().min(3, "Inclusion cannot be empty.") })),
  exclusions: z.array(z.object({ value: z.string().min(3, "Exclusion cannot be empty.") })),
})
.refine(data => data.videoUrl || (data.videoFile && (data.videoFile instanceof FileList) && data.videoFile.length > 0 && data.videoFile[0].size > 0), {
    message: "Either a package card video URL or a file upload is required.",
    path: ["videoFile"],
})
.refine(data => data.heroVideoUrl || (data.heroVideoFile && (data.heroVideoFile instanceof FileList) && data.heroVideoFile.length > 0 && data.heroVideoFile[0].size > 0), {
    message: "Either a package hero video URL or a file upload is required.",
    path: ["heroVideoFile"],
});


type PackageFormValues = z.infer<typeof packageSchema>;

const initialState: AddPackageState = {
    message: "",
    success: false,
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
      {pending ? "Saving..." : "Save Package"}
    </Button>
  );
}


export function AddPackageForm({ destination: preselectedDestination }: { destination: string }) {
  const [state, formAction] = useActionState(addPackage, initialState);
  const { toast } = useToast();
  const router = useRouter();
  
  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PackageFormValues>({
    resolver: zodResolver(packageSchema),
    defaultValues: {
      destination: preselectedDestination,
      gallery: [{ url: "", hint: "" }],
      itinerary: [{ day: 1, title: "", description: "", points: [{value: ""}] }],
      inclusions: [{value: ""}],
      exclusions: [{value: ""}],
      prices: { threeStar: 0, fourStar: 0, fiveStar: 0 },
      videoUrl: '',
      heroVideoUrl: '',
    },
  });

  const { fields: galleryFields, append: appendGallery, remove: removeGallery } = useFieldArray({
    control,
    name: "gallery",
  });

  const { fields: itineraryFields, append: appendItinerary, remove: removeItinerary } = useFieldArray({
    control,
    name: "itinerary",
  });
  
  const { fields: inclusionFields, append: appendInclusion, remove: removeInclusion } = useFieldArray({ control, name: "inclusions" });
  const { fields: exclusionFields, append: appendExclusion, remove: removeExclusion } = useFieldArray({ control, name: "exclusions" });
  
  const destination = watch("destination");

  useEffect(() => {
    if (state.message) {
        if (state.success) {
            toast({
                title: "Success!",
                description: state.message,
            });
            const destinationSlug = destination.toLowerCase().replace(/\s+/g, '-');
            router.push(`/admin/packages/${destinationSlug}`);
        } else {
             toast({
                title: "An error occurred",
                description: state.message,
                variant: "destructive"
            });
        }
    }
  }, [state, toast, router, destination])
  
  const onFormSubmit = (data: PackageFormValues) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'prices' && typeof value === 'object' && value !== null) {
        Object.entries(value).forEach(([priceKey, priceValue]) => {
          formData.append(`prices.${priceKey}`, String(priceValue));
        });
      } else if (key === 'gallery' && Array.isArray(value)) {
        formData.append('gallery', JSON.stringify(value.map(item => ({ url: item.url, hint: item.hint }))));
        value.forEach((item, index) => {
          const fileList = item.file as FileList | null;
          if (fileList && fileList.length > 0) {
            formData.append(`gallery.${index}.file`, fileList[0]);
          }
        });
      } else if (key === 'itinerary' || key === 'inclusions' || key === 'exclusions') {
        formData.append(key, JSON.stringify(value));
      } else if (key === 'videoFile' || key === 'heroVideoFile') {
        const fileList = value as FileList | null;
        if (fileList && fileList.length > 0) {
          formData.append(key, fileList[0]);
        }
      } else if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });
    
    formAction(formData);
  };


  return (
    <>
    <form 
        action={handleSubmit(onFormSubmit)} 
        className="space-y-8"
    >
      <Card>
        <CardHeader>
          <CardTitle>Package Details</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Package Title</Label>
            <Input id="title" {...register("title")} />
            {errors.title && <p className="text-sm font-medium text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <Input id="destination" {...register("destination")} readOnly disabled />
              {errors.destination && <p className="text-sm font-medium text-destructive">{errors.destination.message}</p>}
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" {...register("description")} />
            {errors.description && <p className="text-sm font-medium text-destructive">{errors.description.message}</p>}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Pricing (USD per person)</CardTitle>
          <CardDescription>Enter the price for each hotel category.</CardDescription>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-3 gap-6">
            <div className="space-y-2">
                <Label htmlFor="priceThreeStar" className="flex items-center gap-1">3 <Star className="h-4 w-4 text-yellow-400 fill-yellow-400"/> Hotel Package</Label>
                <Input id="priceThreeStar" type="number" {...register("prices.threeStar")} />
                {errors.prices?.threeStar && <p className="text-sm font-medium text-destructive">{errors.prices.threeStar.message}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="priceFourStar" className="flex items-center gap-1">4 <Star className="h-4 w-4 text-yellow-400 fill-yellow-400"/> Hotel Package</Label>
                <Input id="priceFourStar" type="number" {...register("prices.fourStar")} />
                {errors.prices?.fourStar && <p className="text-sm font-medium text-destructive">{errors.prices.fourStar.message}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="priceFiveStar" className="flex items-center gap-1">5 <Star className="h-4 w-4 text-yellow-400 fill-yellow-400"/> Hotel Package</Label>
                <Input id="priceFiveStar" type="number" {...register("prices.fiveStar")} />
                {errors.prices?.fiveStar && <p className="text-sm font-medium text-destructive">{errors.prices.fiveStar.message}</p>}
            </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>Media</CardTitle>
          <CardDescription>Upload files from your device or provide direct URLs for videos.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8">
            <FileUploadOrUrlInput
                control={control}
                name="video"
                label="Package Card Video"
                urlFieldName="videoUrl"
                fileFieldName="videoFile"
                watch={watch}
                setValue={setValue}
                error={(errors.videoFile || errors.videoUrl)?.message as string | undefined}
            />
             <FileUploadOrUrlInput
                control={control}
                name="heroVideo"
                label="Package Page Hero Video"
                urlFieldName="heroVideoUrl"
                fileFieldName="heroVideoFile"
                watch={watch}
                setValue={setValue}
                error={(errors.heroVideoFile || errors.heroVideoUrl)?.message as string | undefined}
            />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Image Gallery</CardTitle>
           <CardDescription>Upload files or provide URLs for gallery images.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {galleryFields.map((field, index) => (
            <div key={field.id} className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start p-4 border rounded-md">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-grow">
                 <FileUploadOrUrlInput
                    control={control}
                    name={`gallery.${index}`}
                    label={`Image ${index + 1}`}
                    urlFieldName={`gallery.${index}.url`}
                    fileFieldName={`gallery.${index}.file`}
                    watch={watch}
                    setValue={setValue}
                    error={errors.gallery?.[index]?.root?.message || errors.gallery?.[index]?.file?.message || errors.gallery?.[index]?.url?.message}
                />
                 <div className="space-y-2">
                     <Label htmlFor={`gallery.${index}.hint`}>AI Hint (max 2 words)</Label>
                     <Input id={`gallery.${index}.hint`} {...register(`gallery.${index}.hint`)} placeholder="e.g. temple ruins" />
                     {errors.gallery?.[index]?.hint && <p className="text-sm font-medium text-destructive">{errors.gallery[index]?.hint?.message}</p>}
                 </div>
              </div>
              <Button type="button" variant="destructive" size="icon" onClick={() => removeGallery(index)} className="mt-6">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => appendGallery({ url: "", file: undefined, hint: "" })}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Image
          </Button>
          {errors.gallery?.root && <p className="text-sm font-medium text-destructive">{errors.gallery.root.message}</p>}
        </CardContent>
      </Card>
      
      <Card>
          <CardHeader>
              <CardTitle>Inclusions &amp; Exclusions</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
              <DynamicListField control={control} name="inclusions" label="Inclusions" fields={inclusionFields} append={appendInclusion} remove={removeInclusion} errors={errors.inclusions}/>
              <DynamicListField control={control} name="exclusions" label="Exclusions" fields={exclusionFields} append={appendExclusion} remove={removeExclusion} errors={errors.exclusions}/>
          </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Itinerary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {itineraryFields.map((field, index) => (
            <div key={field.id} className="p-4 border rounded-md space-y-4 relative">
              <input type="hidden" {...register(`itinerary.${index}.day`)} value={index + 1} />
              <div className="flex justify-between items-center">
                 <h4 className="text-lg font-semibold">Day {index + 1}</h4>
                 <Button type="button" variant="ghost" size="icon" onClick={() => removeItinerary(index)} className="text-destructive hover:bg-destructive/10">
                    <Trash2 className="h-4 w-4" />
                  </Button>
              </div>
              <div className="space-y-2">
                <Label htmlFor={`itinerary.${index}.title`}>Title</Label>
                <Input id={`itinerary.${index}.title`} {...register(`itinerary.${index}.title`)} />
                {errors.itinerary?.[index]?.title && <p className="text-sm font-medium text-destructive">{errors.itinerary[index]?.title?.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor={`itinerary.${index}.description`}>Description</Label>
                <Textarea id={`itinerary.${index}.description`} {...register(`itinerary.${index}.description`)} />
                 {errors.itinerary?.[index]?.description && <p className="text-sm font-medium text-destructive">{errors.itinerary[index]?.description?.message}</p>}
              </div>
              <ItineraryPoints control={control} itineraryIndex={index} errors={errors} />
            </div>
          ))}
           {itineraryFields.length < 30 && (
              <Button type="button" variant="outline" onClick={() => appendItinerary({ day: itineraryFields.length + 1, title: "", description: "", points: [{value: ""}] })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Day
              </Button>
            )}
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => reset()}>
          Cancel
        </Button>
        <SubmitButton />
      </div>
    </form>
    </>
  );
}

function DynamicListField({ control, name, label, fields, append, remove, errors }: any) {
    return (
        <div className="space-y-2">
            <Label>{label}</Label>
            {fields.map((field: any, index: number) => (
                <div key={field.id} className="flex items-center gap-2">
                    <Controller
                        control={control}
                        name={`${name}.${index}.value`}
                        render={({ field }) => <Input {...field} />}
                    />
                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                </div>
            ))}
             <Button type="button" variant="outline" size="sm" onClick={() => append({ value: "" })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add {label.slice(0, -1)}
            </Button>
            {errors?.root && <p className="text-sm font-medium text-destructive">{errors.root.message}</p>}
        </div>
    );
}

function FileUploadOrUrlInput({ control, name, label, urlFieldName, fileFieldName, watch, setValue, error }: any) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const urlValue = watch(urlFieldName);
  const fileValue = watch(fileFieldName);

  const handleFileButtonClick = () => {
    fileInputRef.current?.click();
  };

  const fileName = fileValue?.[0]?.name;

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <div className="flex items-center gap-2">
        <Controller
          control={control}
          name={urlFieldName}
          defaultValue=""
          render={({ field }) => (
            <Input
              {...field}
              id={name + "_url"}
              placeholder="https://... or upload"
              disabled={!!fileName}
              value={field.value ?? ""}
            />
          )}
        />
        <Controller
          control={control}
          name={fileFieldName}
          defaultValue={null}
          render={({ field: { onChange, onBlur, name: fieldName } }) => (
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => {
                const files = e.target.files;
                onChange(files);
                if (files && files.length > 0) {
                   setValue(urlFieldName, '', { shouldValidate: true });
                }
              }}
              onBlur={onBlur}
              name={fieldName}
              disabled={!!urlValue}
            />
          )}
        />
        <Button type="button" variant="outline" onClick={handleFileButtonClick} disabled={!!urlValue}>
          <UploadCloud className="mr-2 h-4 w-4" /> Upload
        </Button>
      </div>
      {fileName && <p className="text-sm text-muted-foreground">File: {fileName}</p>}
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}
    </div>
  );
}


function ItineraryPoints({ control, itineraryIndex, errors }: { control: any, itineraryIndex: number, errors: any }) {
    const { fields, append, remove } = useFieldArray({
      control,
      name: `itinerary.${itineraryIndex}.points`,
    });

    const itineraryErrors = errors.itinerary;
    
    return (
        <div className="space-y-2 pl-4">
          <Label>Key Points</Label>
          {fields.map((field, pointIndex) => (
            <div key={field.id} className="flex gap-2 items-center">
              <Controller
                control={control}
                name={`itinerary.${itineraryIndex}.points.${pointIndex}.value`}
                render={({ field }) => (
                   <Input
                    {...field}
                    placeholder={`Point ${pointIndex + 1}`}
                  />
                )}
              />
              <Button type="button" variant="ghost" size="icon" onClick={() => remove(pointIndex)} className="text-destructive hover:bg-destructive/10">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => append({ value: "" })}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Point
          </Button>
          {itineraryErrors?.[itineraryIndex]?.points?.message && <p className="text-sm font-medium text-destructive">{itineraryErrors?.[itineraryIndex]?.points?.message}</p>}
          {itineraryErrors?.[itineraryIndex]?.points?.root?.message && <p className="text-sm font-medium text-destructive">{itineraryErrors?.[itineraryIndex]?.points?.root?.message}</p>}
        </div>
      );
}
