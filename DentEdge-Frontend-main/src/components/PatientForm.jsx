import React, { useState, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  User, Phone, MapPin, Heart, AlertTriangle, FileText, Loader2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useNavigate } from "react-router-dom";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "../components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "../components/ui/select";
import { toast } from "react-toastify";
import { api } from "../config/axios";

// Helper function to calculate age on the fly
const calculateAgeFromDob = (dobString) => {
  if (!dobString) return 0;
  const today = new Date();
  const birthDate = new Date(dobString);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

// Name Pattern: Allows letters, spaces, hyphens, and apostrophes
const nameRegex = /^[A-Za-z\s'-]+$/;
// Indian Phone Pattern: Allows optional +91 or 91, followed by 10 digits starting with 6-9
const indianPhoneRegex = /^(?:\+91|91)?[6-9]\d{9}$/;
// Indian PIN Code Pattern: Exactly 6 digits
const indianPinRegex = /^[1-9]\d{5}$/;

const patientSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name cannot exceed 50 characters")
    .regex(nameRegex, "First name can only contain letters, spaces, hyphens, or apostrophes"),
  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name cannot exceed 50 characters")
    .regex(nameRegex, "Last name can only contain letters, spaces, hyphens, or apostrophes"),
  gender: z.string().optional(),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((val) => {
      const selectedDate = new Date(val);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate <= today;
    }, "Date of birth cannot be a future date")
    .refine((val) => {
      const computedAge = calculateAgeFromDob(val);
      return computedAge <= 100;
    }, "Patient age cannot exceed 100 years"),
  age: z.preprocess(
    (val) => (val === "" || val === undefined ? undefined : Number(val)),
    z.number().min(0, "Age cannot be negative").max(100, "Age cannot exceed 100 years")
  ),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .transform((val) => val.toLowerCase()),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .regex(indianPhoneRegex, "Enter a valid Indian mobile number (+91 or 10 digits)"),
  address: z.object({
    street: z.string().trim().optional(),
    city: z.string().trim().optional(),
    state: z.string().trim().optional(),
    postalCode: z
      .string()
      .trim()
      .optional()
      .transform((val) => (val === "" ? undefined : val))
      .pipe(z.string().regex(indianPinRegex, "Enter a valid 6-digit Indian PIN code").optional()),
    country: z.string().trim().optional(),
  }),
  bloodGroup: z.string().optional(),
  emergencyContact: z.object({
    name: z
      .string()
      .trim()
      .optional()
      .transform((val) => (val === "" ? undefined : val))
      .pipe(z.string().min(2, "Emergency contact name must be at least 2 characters").optional()),
    relationship: z.string().trim().optional(),
    phone: z
      .string()
      .trim()
      .optional()
      .transform((val) => (val === "" ? undefined : val))
      .pipe(z.string().regex(indianPhoneRegex, "Enter a valid Indian mobile number").optional()),
  }),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes cannot exceed 1000 characters")
    .optional(),
});


const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const PatientForm = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const requiredMark = <span className="text-destructive font-bold ml-0.5" aria-hidden="true">*</span>;

  const form = useForm({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      age: "" ,
      dateOfBirth: "",
      gender: undefined,
      bloodGroup: undefined,
      address: {
        street: "", city: "", state: "", postalCode: "", country: "",
      },
      emergencyContact: {
        name: "", relationship: "", phone: "",
      },
      notes: "",
    },
  });

  // Dynamic monitoring of the dateOfBirth field
  const watchedDob = useWatch({
    control: form.control,
    name: "dateOfBirth",
  });

  // Automation hook: Whenever DOB changes, update Age accurately
  useEffect(() => {
    if (watchedDob) {
      const computedAge = calculateAgeFromDob(watchedDob);
      // Synchronize calculated values back into React Hook Form context
      if (computedAge >= 0 && computedAge <= 100) {
        form.setValue("age", computedAge, {
          shouldValidate: true,
          shouldDirty: true,
        });
      } else if (computedAge > 100) {
        form.setValue("age", computedAge, { shouldValidate: true });
      }
    } else {
      form.setValue("age", "");
    }
  }, [watchedDob, form]);

  // Hook to automatically shift focus onto the first invalid DOM node upon failed validation cycles
  useEffect(() => {
    if (form.formState.isSubmitted && !form.formState.isValid) {
      const firstErrorKey = Object.keys(form.formState.errors)[0];
      if (firstErrorKey) {
        const errorElement = document.getElementsByName(firstErrorKey)[0];
        if (errorElement) {
          errorElement.focus();
        } else {
          // Fallback handling for nested objects (e.g. address.postalCode)
         const nestedElement = document.querySelector(
  `[name^="${firstErrorKey}"]`
);
        }
      }
    }
  }, [form.formState.isSubmitted, form.formState.submitCount, form.formState.errors]);

  // Pre-fill form with existing patient data
  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const stored = JSON.parse(localStorage.getItem("user") || "{}");
        const id = stored?.id || stored?._id;
        if (!id) return;

        const response = await api.get(`/patients/${id}`);
        const data = response?.data;
        if (!data) return;

        form.reset({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          gender: data.gender || undefined,
          dateOfBirth: data.dateOfBirth ? data.dateOfBirth.split("T")[0] : "",
          age: data.age ?? "",
          email: data.email || "",
          phone: data.phone || "",
          address: {
            street: data.address?.street || "",
            city: data.address?.city || "",
            state: data.address?.state || "",
            postalCode: data.address?.postalCode || "",
            country: data.address?.country || "",
          },
          bloodGroup: data.bloodGroup || undefined,
          emergencyContact: {
            name: data.emergencyContact?.name || "",
            relationship: data.emergencyContact?.relationship || "",
            phone: data.emergencyContact?.phone || "",
          },
          notes: data.notes || "",
        });
      } catch (error) {
        console.error("No existing patient data:", error.message);
      }
    };

    fetchPatientData();
  }, [form]);

  // Normalize and clean structural parameters
const normalizePhoneNumber = (phoneStr) => {
    if (!phoneStr) return "";
    let cleaned = phoneStr.replace(/\s+/g, "");
    if (/^\d{10}$/.test(cleaned)) {
      return `+91${cleaned}`;
    }
    if (/^91\d{10}$/.test(cleaned)) {
      return `+${cleaned}`;
    }
    return cleaned;
  };

  const cleanFormPayload = (values) => {
    return {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      gender: values.gender || undefined,
      dateOfBirth: values.dateOfBirth || undefined,
      age: values.age || undefined,
      email: values.email.trim().toLowerCase(),
      phone: normalizePhoneNumber(values.phone),
      address: {
        street: values.address?.street?.trim() || undefined,
        city: values.address?.city?.trim() || undefined,
        state: values.address?.state?.trim() || undefined,
        postalCode: values.address?.postalCode || undefined,
        country: values.address?.country?.trim() || undefined,
      },
      bloodGroup: values.bloodGroup || undefined,
      emergencyContact: {
        name: values.emergencyContact?.name?.trim() || undefined,
        relationship: values.emergencyContact?.relationship?.trim() || undefined,
        phone: values.emergencyContact?.phone ? normalizePhoneNumber(values.emergencyContact.phone) : undefined,
      },
      notes: values.notes?.trim() || undefined,
    };
  };

  const onSubmit = async (data) => {
    if (submitting) return; // Prevent double taps or concurrent submissions
    setSubmitting(true);
    try {
      const stored = JSON.parse(localStorage.getItem("user") || "{}");
      const id = stored?.id || stored?._id;

      if (!id) {
        toast.error("Could not identify patient. Please log in again.");
        return;
      }

      const payload = cleanFormPayload(data);
      await api.put(`/patients/${id}`, payload);

      toast.success("Patient profile updated successfully!", { autoClose: 1500 });
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      console.error("Failed to save patient records:", error.response?.data || error.message);
      const backendMessage = error.response?.data?.message || error.response?.data?.error;
      toast.error(backendMessage || "Unable to save configuration properties. Check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-background">
      <h1 className="text-3xl font-bold tracking-tight mb-6" id="form-heading">
        Patient Information
      </h1>

      <Form {...form}>
        <form 
          onSubmit={form.handleSubmit(onSubmit)} 
          className="space-y-8" 
          aria-labelledby="form-heading"
          noValidate
        >
          {/* Basic Identity */}
          <section className="space-y-4 p-5  rounded-xl bg-card/50 shadow-sm" aria-labelledby="sec-identity">
            <h2 id="sec-identity" className="flex items-center gap-2 font-semibold text-lg text-primary -b pb-2">
              <User className="h-5 w-5" aria-hidden="true" /> Basic Identity
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="firstName" render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name {requiredMark}</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter first name" autoComplete="given-name" {...field} />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
              
              <FormField control={form.control} name="lastName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name {requiredMark}</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter last name" autoComplete="family-name" {...field} />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
              
              <FormField control={form.control} name="gender" render={({ field }) => (
                <FormItem>
                  <FormLabel>Gender</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                    <FormControl>
                      <SelectTrigger className="w-full bg-background -input hover:bg-accent/50 focus:ring-2 focus:ring-primary/20 transition-all">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white   shadow-md animate-in fade-in-50 slide-in-from-top-1">
                      {["Male", "Female", "Other"].map((g) => (
                        <SelectItem key={g} value={g} className="focus:bg-accent focus:text-accent-foreground hover:bg-green hover:text-white cursor-pointer transition-colors">
                          {g}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
              
              <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of Birth {requiredMark}</FormLabel>
                  <FormControl>
                    <input 
                      type="date" 
                      max={new Date().toISOString().split("T")[0]}
                      {...field} 
                      className="flex h-10 w-full rounded-md  -input bg-background px-3 py-2 text-sm ring-offset-background file:-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-accent/20 transition-colors" 
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
              
              <FormField control={form.control} name="age" render={({ field }) => (
                <FormItem>
                  <FormLabel>Age (Auto-Calculated)</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      placeholder="Calculated automatically from DOB" 
                      readOnly 
                      tabIndex={-1}
                      className="bg-muted hover:bg-muted font-medium cursor-not-allowed select-none focus-visible:ring-0 focus-visible:ring-offset-0 opacity-80"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
            </div>
          </section>

          {/* Contact */}
          <section className="space-y-4 p-5  rounded-xl bg-card/50 shadow-sm" aria-labelledby="sec-contact">
            <h2 id="sec-contact" className="flex items-center gap-2 font-semibold text-lg text-primary -b pb-2">
              <Phone className="h-5 w-5" aria-hidden="true" /> Contact Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone {requiredMark}</FormLabel>
                  <FormControl>
                    <Input placeholder="+91 9876543210" type="tel" autoComplete="tel" {...field} />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
              
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address {requiredMark}</FormLabel>
                  <FormControl>
                    <Input placeholder="example@email.com" type="email" autoComplete="email" {...field} />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
            </div>
          </section>

          {/* Address */}
          <section className="space-y-4 p-5  rounded-xl bg-card/50 shadow-sm" aria-labelledby="sec-address">
            <h2 id="sec-address" className="flex items-center gap-2 font-semibold text-lg text-primary -b pb-2">
              <MapPin className="h-5 w-5" aria-hidden="true" /> Address Details
            </h2>
            <FormField control={form.control} name="address.street" render={({ field }) => (
              <FormItem>
                <FormLabel>Street Address</FormLabel>
                <FormControl>
                  <Input placeholder="House number, street name" autoComplete="street-address" {...field} />
                </FormControl>
                <FormMessage className="text-xs font-medium" />
              </FormItem>
            )} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField control={form.control} name="address.city" render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl><Input placeholder="Enter city" {...field} /></FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
              <FormField control={form.control} name="address.state" render={({ field }) => (
                <FormItem>
                  <FormLabel>State</FormLabel>
                  <FormControl><Input placeholder="Enter state" {...field} /></FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
              <FormField control={form.control} name="address.postalCode" render={({ field }) => (
                <FormItem>
                  <FormLabel>Postal Code (PIN)</FormLabel>
                  <FormControl><Input placeholder="462001" maxLength={6} {...field} /></FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
            </div>
          </section>

          {/* Medical Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-4 p-5  rounded-xl bg-card/50 shadow-sm" aria-labelledby="sec-medical">
              <h2 id="sec-medical" className="flex items-center gap-2 font-semibold text-lg text-primary -b pb-2">
                <Heart className="h-5 w-5" aria-hidden="true" /> Medical Info
              </h2>
              <FormField control={form.control} name="bloodGroup" render={({ field }) => (
                <FormItem>
                  <FormLabel>Blood Group</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                    <FormControl>
                      <SelectTrigger className="w-full bg-background -input hover:bg-accent/50 focus:ring-2 focus:ring-primary/20 transition-all">
                        <SelectValue placeholder="Select group" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white  shadow-md">
                      {bloodGroups.map((bg) => (
                        <SelectItem key={bg} value={bg} className="focus:bg-accent focus:text-accent-foreground  hover:bg-green hover:text-white  cursor-pointer">
                          {bg}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )} />
            </section>

            {/* Emergency Contact */}
            <section className="space-y-4 p-5  rounded-xl bg-card/50 shadow-sm" aria-labelledby="sec-emergency">
              <h2 id="sec-emergency" className="flex items-center gap-2 font-semibold text-lg text-primary -b pb-2">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" /> Emergency Contact
              </h2>
              <div className="grid grid-cols-1 gap-3">
                <FormField control={form.control} name="emergencyContact.name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Name</FormLabel>
                    <FormControl><Input placeholder="Emergency contact name" {...field} /></FormControl>
                    <FormMessage className="text-xs font-medium" />
                  </FormItem>
                )} />
                <FormField control={form.control} name="emergencyContact.relationship" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relationship</FormLabel>
                    <FormControl><Input placeholder="e.g., Spouse, Parent" {...field} /></FormControl>
                    <FormMessage className="text-xs font-medium" />
                  </FormItem>
                )} />
                <FormField control={form.control} name="emergencyContact.phone" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Emergency Phone</FormLabel>
                    <FormControl><Input placeholder="+91 9876543210" type="tel" {...field} /></FormControl>
                    <FormMessage className="text-xs font-medium" />
                  </FormItem>
                )} />
              </div>
            </section>
          </div>

          {/* Notes */}
          <section className="space-y-4 p-5  rounded-xl bg-card/50 shadow-sm" aria-labelledby="sec-notes">
            <h2 id="sec-notes" className="flex items-center gap-2 font-semibold text-lg text-primary -b pb-2">
              <FileText className="h-5 w-5" aria-hidden="true" /> Additional Notes
            </h2>
            <FormField control={form.control} name="notes" render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea 
                    rows={4} 
                    placeholder="Additional medical or personal information (maximum 1000 characters)" 
                    className="resize-y min-h-[100px] bg-background focus-visible:ring-2 focus-visible:ring-primary/20"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-xs font-medium" />
              </FormItem>
            )} />
          </section>

          {/* Form Control Elements */}
          <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4 -t -">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => form.reset()}
              disabled={submitting}
              className="w-full sm:w-auto order-2 sm:order-1 -muted-foreground/20 hover:bg-muted transition-colors"
            >
              Clear Form
            </Button>
            <Button 
              type="submit" 
              className="w-full sm:w-auto px-10 order-1 sm:order-2 font-semibold shadow-md active:scale-[0.98] transition-all" 
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                "Save Information"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default PatientForm;