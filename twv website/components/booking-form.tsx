
"use client";

import { useState, useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon, Minus, Plus, Loader2, CheckCircle } from "lucide-react";
import { submitBookingForm, type BookingState } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

const rotatingMessages = [
    "Unlock <strong>exclusive rates</strong> by sharing your travel plans below!",
    "Let us craft your <strong>dream trip</strong> with personalized offers just for you.",
    "Provide the details below to access <strong>special rates</strong> unavailable to the public.",
    "Your custom itinerary and <strong>exclusive pricing</strong> are just a few clicks away."
];

const initialState: BookingState = {
  message: null,
  errors: {},
  success: false
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto" size="lg">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? "Submitting..." : "Get My Special Rate"}
    </Button>
  );
}

export function BookingForm({ children, defaultDestination }: { children: React.ReactNode; defaultDestination: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(submitBookingForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [childAges, setChildAges] = useState<string[]>([]);
  const [dates, setDates] = useState<DateRange | undefined>();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const messageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (messageContainerRef.current) {
        messageContainerRef.current.style.transition = 'transform 0.5s ease-in-out, opacity 0.5s ease-in-out';
        messageContainerRef.current.style.transform = 'translateY(-100%)';
        messageContainerRef.current.style.opacity = '0';
        
        setTimeout(() => {
            setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % rotatingMessages.length);
            if (messageContainerRef.current) {
                messageContainerRef.current.style.transition = 'none';
                messageContainerRef.current.style.transform = 'translateY(100%)';
                
                setTimeout(() => {
                    if (messageContainerRef.current) {
                        messageContainerRef.current.style.transition = 'transform 0.5s ease-in-out, opacity 0.5s ease-in-out';
                        messageContainerRef.current.style.transform = 'translateY(0)';
                        messageContainerRef.current.style.opacity = '1';
                    }
                }, 50)
            }
        }, 500)
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (state.message) {
        if (state.success) {
            setIsOpen(false);
            toast({
                title: (
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="font-bold">Request Sent!</span>
                    </div>
                ),
                description: state.message,
            });
            // Reset state manually after success
            if (formRef.current) formRef.current.reset();
            setAdults(1);
            setChildrenCount(0);
            setChildAges([]);
            setDates(undefined);
            state.success = false; // Reset for next submission
            state.message = null;
            state.errors = {};
        } else if (state.errors && Object.keys(state.errors).length > 0) {
            toast({
                title: "Missing Information",
                description: state.message,
                variant: "destructive",
            });
        }
    }
}, [state, toast]);

  const handleChildrenChange = (change: number) => {
    const newCount = Math.max(0, childrenCount + change);
    setChildrenCount(newCount);
    setChildAges(prev => {
        const newAges = [...prev];
        newAges.length = newCount;
        return newAges.map(age => age || "2-11.99");
    });
  };

  const handleChildAgeChange = (index: number, value: string) => {
    setChildAges(prev => {
        const newAges = [...prev];
        newAges[index] = value;
        return newAges;
    });
  }
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
        // Reset form state on close
        if (formRef.current) formRef.current.reset();
        setAdults(1);
        setChildrenCount(0);
        setChildAges([]);
        setDates(undefined);
        if (state) {
            state.message = null;
            state.errors = {};
            state.success = false;
        }
    }
    setIsOpen(open);
  }

  const travelDatesValue = dates?.from ? format(dates.from, "yyyy-MM-dd") + (dates.to ? ` to ${format(dates.to, "yyyy-MM-dd")}` : "") : "";


  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] grid-rows-[auto_1fr] p-0">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-center text-2xl font-bold text-primary">Let's Plan Your Perfect Trip!</DialogTitle>
           <div className="text-center text-muted-foreground h-12 overflow-hidden relative font-semibold text-lg text-primary/80">
               <div ref={messageContainerRef} className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-in-out" dangerouslySetInnerHTML={{ __html: rotatingMessages[currentMessageIndex] }} />
           </div>
        </DialogHeader>
        <form action={formAction} ref={formRef} id="booking-form" className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 overflow-y-auto px-6 py-2">
            
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="destination">Destination</Label>
                    <Select name="destination" defaultValue={defaultDestination} required>
                        <SelectTrigger id="destination" className="w-full">
                            <SelectValue placeholder="Select a destination" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Sri Lanka">Sri Lanka</SelectItem>
                            <SelectItem value="UAE">UAE</SelectItem>
                            <SelectItem value="Bali">Bali</SelectItem>
                            <SelectItem value="Maldives">Maldives</SelectItem>
                        </SelectContent>
                    </Select>
                    {state.errors?.destination && <p className="text-sm font-medium text-destructive">{state.errors.destination[0]}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Adults (12+)</Label>
                        <div className="flex items-center gap-2">
                           <Button type="button" variant="outline" size="icon" onClick={() => setAdults(v => Math.max(1, v - 1))}><Minus className="h-4 w-4"/></Button>
                           <Input name="adults" className="text-center" value={adults} readOnly />
                           <Button type="button" variant="outline" size="icon" onClick={() => setAdults(v => v + 1)}><Plus className="h-4 w-4"/></Button>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Children</Label>
                        <div className="flex items-center gap-2">
                           <Button type="button" variant="outline" size="icon" onClick={() => handleChildrenChange(-1)}><Minus className="h-4 w-4"/></Button>
                           <Input name="children" className="text-center" value={childrenCount} readOnly />
                           <Button type="button" variant="outline" size="icon" onClick={() => handleChildrenChange(1)}><Plus className="h-4 w-4"/></Button>
                        </div>
                    </div>
                </div>

                 {childrenCount > 0 && (
                    <div className="space-y-2">
                        <Label>Child Ages</Label>
                        <div className="grid grid-cols-2 gap-2">
                        {[...Array(childrenCount)].map((_, i) => (
                           <Select key={i} name="childAges" required onValueChange={(value) => handleChildAgeChange(i, value)} defaultValue="2-11.99">
                                <SelectTrigger>
                                    <SelectValue placeholder={`Child ${i + 1} Age`} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="0-1.99">Infant (0 - 1.99 yrs)</SelectItem>
                                    <SelectItem value="2-11.99">Child (2 - 11.99 yrs)</SelectItem>
                                </SelectContent>
                           </Select>
                        ))}
                        </div>
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="nights">Number of Nights</Label>
                    <Input id="nights" name="nights" type="number" placeholder="e.g., 7" required />
                     {state.errors?.nights && <p className="text-sm font-medium text-destructive">{state.errors.nights[0]}</p>}
                </div>

                 <div className="space-y-2">
                    <Label>Travel Dates</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                           <Button
                              id="date"
                              variant={"outline"}
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !dates && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {dates?.from ? (
                                dates.to ? (
                                  <>
                                    {format(dates.from, "LLL dd, y")} -{" "}
                                    {format(dates.to, "LLL dd, y")}
                                  </>
                                ) : (
                                  format(dates.from, "LLL dd, y")
                                )
                              ) : (
                                <span>Pick a date range</span>
                              )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                           <Calendar
                              initialFocus
                              mode="range"
                              defaultMonth={dates?.from}
                              selected={dates}
                              onSelect={setDates}
                              numberOfMonths={2}
                           />
                        </PopoverContent>
                    </Popover>
                    <input type="hidden" name="travelDates" value={travelDatesValue} />
                    {state.errors?.travelDates && <p className="text-sm font-medium text-destructive">{state.errors.travelDates[0]}</p>}
                </div>
            </div>

            <div className="space-y-4">
                 <div className="space-y-2">
                    <Label>Hotel Category</Label>
                    <RadioGroup name="hotelCategory" defaultValue="4-star" required className="flex gap-4 pt-2">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="3-star" id="3-star" />
                            <Label htmlFor="3-star">3 Stars</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="4-star" id="4-star" />
                            <Label htmlFor="4-star">4 Stars</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="5-star" id="5-star" />
                            <Label htmlFor="5-star">5 Stars</Label>
                        </div>
                    </RadioGroup>
                    {state.errors?.hotelCategory && <p className="text-sm font-medium text-destructive">{state.errors.hotelCategory[0]}</p>}
                </div>

                 <div className="space-y-2">
                    <Label>Meal Plan</Label>
                    <RadioGroup name="mealPlan" defaultValue="Breakfast" required className="space-y-1 pt-2">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Breakfast" id="breakfast" />
                            <Label htmlFor="breakfast">Breakfast only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Half Board" id="half-board" />
                            <Label htmlFor="half-board">Breakfast and Dinner only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                           <RadioGroupItem value="Full Board" id="full-board" />
                            <Label htmlFor="full-board">All three meals</Label>
                        </div>
                    </RadioGroup>
                    {state.errors?.mealPlan && <p className="text-sm font-medium text-destructive">{state.errors.mealPlan[0]}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" name="email" type="email" placeholder="your@email.com" required />
                        {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="mobile">Mobile (WhatsApp)</Label>
                        <Input id="mobile" name="mobile" type="tel" placeholder="+1 (555) 123-4567" required />
                        {state.errors?.mobile && <p className="text-sm font-medium text-destructive">{state.errors.mobile[0]}</p>}
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Input id="country" name="country" placeholder="Your Country" required />
                        {state.errors?.country && <p className="text-sm font-medium text-destructive">{state.errors.country[0]}</p>}
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" name="city" placeholder="Your City" required />
                         {state.errors?.city && <p className="text-sm font-medium text-destructive">{state.errors.city[0]}</p>}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="specialRequest">Special Requests</Label>
                    <Textarea id="specialRequest" name="specialRequest" placeholder="e.g., vegetarian meals, room with a view, etc." rows={2} />
                </div>
            </div>
             <DialogFooter className="md:col-span-2 p-6 pt-4 border-t mt-2">
                <DialogClose asChild>
                    <Button type="button" variant="outline" size="lg" className="px-6">Cancel</Button>
                </DialogClose>
                <SubmitButton/>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

    