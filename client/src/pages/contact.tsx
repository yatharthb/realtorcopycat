import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Loader2,
  Home,
  Search,
  MessageSquare,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { realtorInfo, properties, getPropertyById, formatPriceFull, type Property } from "@/data/realtor-data";
import { useToast } from "@/hooks/use-toast";

type InquiryType = "buying" | "selling" | "general";
type Step = "info" | "verify" | "details" | "review";

interface FormData {
  name: string;
  email: string;
  phone: string;
  inquiryType: InquiryType;
  message: string;
  // Property attachment (for sellers or referencing a listing)
  attachedProperty: Property | null;
  propertyAddress: string;
  propertyCity: string;
  propertyZip: string;
  propertyBeds: string;
  propertyBaths: string;
  propertySqft: string;
  propertyType: string;
  propertyDescription: string;
  propertyTimeline: string;
}

export default function Contact() {
  const [location] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState<Step>("info");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showPropertySearch, setShowPropertySearch] = useState(false);
  const [propertySearchQuery, setPropertySearchQuery] = useState("");

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    inquiryType: "buying",
    message: "",
    attachedProperty: null,
    propertyAddress: "",
    propertyCity: "",
    propertyZip: "",
    propertyBeds: "",
    propertyBaths: "",
    propertySqft: "",
    propertyType: "Single Family",
    propertyDescription: "",
    propertyTimeline: "",
  });

  // Check for pre-selected property from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const propertyId = params.get("property");
    if (propertyId) {
      const property = getPropertyById(propertyId);
      if (property) {
        setForm((prev) => ({
          ...prev,
          attachedProperty: property,
          inquiryType: "buying",
          message: `I'm interested in ${property.title} at ${property.address}, ${property.neighborhood}.`,
        }));
      }
    }
  }, [location]);

  const steps: { key: Step; label: string; icon: React.ReactNode }[] = [
    { key: "info", label: "Your Info", icon: <MessageSquare className="w-4 h-4" /> },
    { key: "verify", label: "Verify Phone", icon: <Shield className="w-4 h-4" /> },
    { key: "details", label: "Details", icon: <Home className="w-4 h-4" /> },
    { key: "review", label: "Review", icon: <CheckCircle className="w-4 h-4" /> },
  ];

  const currentStepIndex = steps.findIndex((s) => s.key === step);

  function updateForm(field: keyof FormData, value: string | Property | null) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function isStepValid(stepKey: Step): boolean {
    switch (stepKey) {
      case "info":
        return form.name.trim() !== "" && form.email.trim() !== "" && form.phone.trim().length >= 10 && form.message.trim() !== "";
      case "verify":
        return otpVerified;
      case "details":
        return true; // Optional step
      case "review":
        return true;
      default:
        return false;
    }
  }

  async function handleSendOtp() {
    if (!form.phone || form.phone.trim().length < 10) {
      toast({ title: "Invalid phone number", description: "Please enter a valid phone number.", variant: "destructive" });
      return;
    }
    setIsSendingOtp(true);
    try {
      const res = await fetch("/api/verify/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: form.phone }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        toast({ title: "Code Sent", description: "A verification code has been sent to your phone." });
        // In development, auto-fill the code for testing
        if (data._devCode) {
          setOtpCode(data._devCode);
        }
      } else {
        toast({ title: "Error", description: data.message, variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Failed to send verification code. Please try again.", variant: "destructive" });
    } finally {
      setIsSendingOtp(false);
    }
  }

  async function handleVerifyOtp() {
    if (!otpCode || otpCode.length !== 6) {
      toast({ title: "Invalid code", description: "Please enter the 6-digit code.", variant: "destructive" });
      return;
    }
    setIsVerifying(true);
    try {
      const res = await fetch("/api/verify/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: form.phone, code: otpCode }),
      });
      const data = await res.json();
      if (res.ok && data.verified) {
        setOtpVerified(true);
        toast({ title: "Verified!", description: "Your phone number has been verified." });
      } else {
        toast({ title: "Verification Failed", description: data.message, variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Verification failed. Please try again.", variant: "destructive" });
    } finally {
      setIsVerifying(false);
    }
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    try {
      const body: Record<string, unknown> = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        phoneVerified: otpVerified,
        inquiryType: form.inquiryType,
        message: form.message,
      };

      if (form.attachedProperty) {
        body.attachedListingId = form.attachedProperty.id;
      }

      if (form.inquiryType === "selling") {
        if (form.propertyAddress) body.propertyAddress = form.propertyAddress;
        if (form.propertyCity) body.propertyCity = form.propertyCity;
        if (form.propertyZip) body.propertyZip = form.propertyZip;
        if (form.propertyBeds) body.propertyBeds = parseInt(form.propertyBeds);
        if (form.propertyBaths) body.propertyBaths = parseInt(form.propertyBaths);
        if (form.propertySqft) body.propertySqft = parseInt(form.propertySqft);
        if (form.propertyType) body.propertyType = form.propertyType;
        if (form.propertyDescription) body.propertyDescription = form.propertyDescription;
        if (form.propertyTimeline) body.propertyTimeline = form.propertyTimeline;
      }

      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setSubmitted(true);
        toast({ title: "Inquiry Sent!", description: "We'll be in touch shortly." });
      } else {
        const data = await res.json();
        toast({ title: "Error", description: data.message || "Failed to submit inquiry.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Failed to submit. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  }

  const filteredProperties = propertySearchQuery.trim()
    ? properties.filter(
        (p) =>
          p.title.toLowerCase().includes(propertySearchQuery.toLowerCase()) ||
          p.address.toLowerCase().includes(propertySearchQuery.toLowerCase()) ||
          p.neighborhood.toLowerCase().includes(propertySearchQuery.toLowerCase())
      )
    : properties.slice(0, 6);

  if (submitted) {
    return (
      <Layout>
        <section className="py-20 lg:py-32">
          <div className="max-w-xl mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-display font-bold mb-4">Thank You, {form.name}!</h1>
              <p className="text-muted-foreground text-lg mb-8">
                Your inquiry has been received. {realtorInfo.firstName} will personally review your message and
                get back to you within 24 hours.
              </p>
              {form.attachedProperty && (
                <div className="bg-secondary/50 p-4 rounded-sm mb-8 text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Referenced Property</p>
                  <p className="font-semibold">{form.attachedProperty.title}</p>
                  <p className="text-sm text-muted-foreground">{form.attachedProperty.address}</p>
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/" className="px-8 py-3 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary/90 transition-colors">
                  Back to Home
                </a>
                <a href="/properties" className="px-8 py-3 border-2 border-primary text-primary text-sm font-semibold rounded-sm hover:bg-primary hover:text-white transition-colors">
                  Browse Properties
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">Get in Touch</p>
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4 text-white">Contact {realtorInfo.firstName}</h1>
            <div className="elegant-divider mx-auto mb-4" />
            <p className="text-white/70 max-w-xl mx-auto">
              Whether you're buying, selling, or have questions about the San Diego market,
              I'm here to help.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              {/* Step Indicator */}
              <div className="flex items-center mb-10">
                {steps.map((s, i) => (
                  <div key={s.key} className="flex items-center">
                    <div
                      className={cn(
                        "w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                        i < currentStepIndex
                          ? "step-completed"
                          : i === currentStepIndex
                          ? "step-active"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {i < currentStepIndex ? <CheckCircle className="w-4 h-4" /> : s.icon}
                    </div>
                    <span
                      className={cn(
                        "hidden sm:block ml-2 text-sm font-medium",
                        i === currentStepIndex ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {s.label}
                    </span>
                    {i < steps.length - 1 && (
                      <div className={cn("w-8 lg:w-16 h-px mx-3", i < currentStepIndex ? "bg-accent" : "bg-border")} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Contact Info */}
              {step === "info" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-2xl font-display font-bold mb-2">Tell Us About Yourself</h2>
                  <p className="text-muted-foreground mb-8">Fill in your contact information and let us know how we can help.</p>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => updateForm("name", e.target.value)}
                          placeholder="John Smith"
                          className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => updateForm("email", e.target.value)}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateForm("phone", e.target.value)}
                        placeholder="(619) 555-0192"
                        className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                      />
                      <p className="text-xs text-muted-foreground mt-1">You'll verify this number in the next step</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">I'm Interested In *</label>
                      <div className="grid grid-cols-3 gap-3">
                        {(["buying", "selling", "general"] as InquiryType[]).map((type) => (
                          <button
                            key={type}
                            onClick={() => updateForm("inquiryType", type)}
                            className={cn(
                              "py-3 px-4 border rounded-sm text-sm font-medium capitalize transition-all duration-200",
                              form.inquiryType === type
                                ? "bg-primary text-white border-primary"
                                : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                            )}
                          >
                            {type === "general" ? "General Inquiry" : type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Message *</label>
                      <textarea
                        value={form.message}
                        onChange={(e) => updateForm("message", e.target.value)}
                        placeholder="Tell us about what you're looking for, your timeline, budget, or any questions you have..."
                        rows={4}
                        className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white resize-none"
                      />
                    </div>

                    {/* Property Attachment */}
                    <div className="border-t border-border/50 pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm font-semibold">Attach a Property (Optional)</h3>
                          <p className="text-xs text-muted-foreground">
                            Reference a listing to give {realtorInfo.firstName} more context
                          </p>
                        </div>
                        <button
                          onClick={() => setShowPropertySearch(!showPropertySearch)}
                          className="text-sm text-accent font-medium hover:text-accent/80 flex items-center gap-1"
                        >
                          <Search className="w-4 h-4" />
                          {form.attachedProperty ? "Change" : "Search Listings"}
                        </button>
                      </div>

                      {form.attachedProperty && (
                        <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-sm border border-border/50">
                          <img
                            src={form.attachedProperty.images[0]}
                            alt={form.attachedProperty.title}
                            className="w-20 h-16 rounded-sm object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-semibold text-sm">{form.attachedProperty.title}</p>
                            <p className="text-xs text-muted-foreground">{form.attachedProperty.address}, {form.attachedProperty.neighborhood}</p>
                            <p className="text-xs font-semibold text-accent">{formatPriceFull(form.attachedProperty.price)}</p>
                          </div>
                          <button
                            onClick={() => updateForm("attachedProperty", null)}
                            className="text-xs text-muted-foreground hover:text-destructive"
                          >
                            Remove
                          </button>
                        </div>
                      )}

                      {showPropertySearch && !form.attachedProperty && (
                        <div className="mt-3 border border-border rounded-sm overflow-hidden">
                          <div className="p-3 border-b border-border bg-secondary/30">
                            <input
                              type="text"
                              value={propertySearchQuery}
                              onChange={(e) => setPropertySearchQuery(e.target.value)}
                              placeholder="Search by address, neighborhood, or title..."
                              className="w-full px-3 py-2 border border-border rounded-sm text-sm bg-white"
                            />
                          </div>
                          <div className="max-h-60 overflow-y-auto">
                            {filteredProperties.map((p) => (
                              <button
                                key={p.id}
                                onClick={() => {
                                  updateForm("attachedProperty", p);
                                  setShowPropertySearch(false);
                                  setPropertySearchQuery("");
                                }}
                                className="w-full flex items-center gap-3 p-3 hover:bg-secondary/50 transition-colors text-left border-b border-border/30 last:border-0"
                              >
                                <img src={p.images[0]} alt={p.title} className="w-16 h-12 rounded-sm object-cover flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">{p.title}</p>
                                  <p className="text-xs text-muted-foreground truncate">{p.address}</p>
                                </div>
                                <span className="text-xs font-semibold text-accent whitespace-nowrap">{formatPriceFull(p.price)}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        onClick={() => setStep("verify")}
                        disabled={!isStepValid("info")}
                        className={cn(
                          "px-8 py-3 text-sm font-semibold rounded-sm inline-flex items-center gap-2 transition-all",
                          isStepValid("info")
                            ? "bg-primary text-white hover:bg-primary/90"
                            : "bg-muted text-muted-foreground cursor-not-allowed"
                        )}
                      >
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Phone Verification */}
              {step === "verify" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-2xl font-display font-bold mb-2">Verify Your Phone Number</h2>
                  <p className="text-muted-foreground mb-8">
                    We'll send a 6-digit code to <strong>{form.phone}</strong> to verify your identity.
                  </p>

                  <div className="max-w-md space-y-6">
                    {!otpSent ? (
                      <button
                        onClick={handleSendOtp}
                        disabled={isSendingOtp}
                        className="w-full px-6 py-3.5 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                      >
                        {isSendingOtp ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending Code...
                          </>
                        ) : (
                          <>
                            <Phone className="w-4 h-4" />
                            Send Verification Code
                          </>
                        )}
                      </button>
                    ) : !otpVerified ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 text-green-700 rounded-sm text-sm">
                          Code sent! Check your phone for the 6-digit verification code.
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Enter 6-Digit Code</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={otpCode}
                              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                              placeholder="000000"
                              maxLength={6}
                              className="flex-1 px-4 py-3 border border-border rounded-sm text-center text-xl font-mono tracking-[0.5em] bg-white"
                            />
                          </div>
                        </div>
                        <button
                          onClick={handleVerifyOtp}
                          disabled={isVerifying || otpCode.length !== 6}
                          className={cn(
                            "w-full px-6 py-3.5 text-sm font-semibold rounded-sm flex items-center justify-center gap-2 transition-colors",
                            otpCode.length === 6
                              ? "bg-primary text-white hover:bg-primary/90"
                              : "bg-muted text-muted-foreground cursor-not-allowed"
                          )}
                        >
                          {isVerifying ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Verifying...
                            </>
                          ) : (
                            "Verify Code"
                          )}
                        </button>
                        <button
                          onClick={handleSendOtp}
                          className="text-sm text-accent hover:text-accent/80 underline"
                        >
                          Resend Code
                        </button>
                      </div>
                    ) : (
                      <div className="p-6 bg-green-50 rounded-sm text-center">
                        <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                        <p className="font-semibold text-green-800">Phone Verified!</p>
                        <p className="text-sm text-green-600 mt-1">{form.phone} has been confirmed.</p>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between pt-8">
                    <button
                      onClick={() => setStep("info")}
                      className="px-6 py-3 text-sm font-medium text-muted-foreground hover:text-primary flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      onClick={() => setStep("details")}
                      disabled={!otpVerified}
                      className={cn(
                        "px-8 py-3 text-sm font-semibold rounded-sm inline-flex items-center gap-2 transition-all",
                        otpVerified
                          ? "bg-primary text-white hover:bg-primary/90"
                          : "bg-muted text-muted-foreground cursor-not-allowed"
                      )}
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Property Details (for sellers) */}
              {step === "details" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-2xl font-display font-bold mb-2">
                    {form.inquiryType === "selling" ? "Tell Us About Your Property" : "Any Additional Details?"}
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    {form.inquiryType === "selling"
                      ? "Providing property details helps us prepare a more accurate market analysis."
                      : "You can skip this step or add any extra information that might be helpful."}
                  </p>

                  {form.inquiryType === "selling" ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2">Property Address</label>
                          <input
                            type="text"
                            value={form.propertyAddress}
                            onChange={(e) => updateForm("propertyAddress", e.target.value)}
                            placeholder="123 Main St"
                            className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-medium mb-2">City</label>
                            <input
                              type="text"
                              value={form.propertyCity}
                              onChange={(e) => updateForm("propertyCity", e.target.value)}
                              placeholder="San Diego"
                              className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">ZIP</label>
                            <input
                              type="text"
                              value={form.propertyZip}
                              onChange={(e) => updateForm("propertyZip", e.target.value)}
                              placeholder="92037"
                              className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Beds</label>
                          <input
                            type="number"
                            value={form.propertyBeds}
                            onChange={(e) => updateForm("propertyBeds", e.target.value)}
                            placeholder="3"
                            className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Baths</label>
                          <input
                            type="number"
                            value={form.propertyBaths}
                            onChange={(e) => updateForm("propertyBaths", e.target.value)}
                            placeholder="2"
                            className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Sqft</label>
                          <input
                            type="number"
                            value={form.propertySqft}
                            onChange={(e) => updateForm("propertySqft", e.target.value)}
                            placeholder="2000"
                            className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Type</label>
                          <select
                            value={form.propertyType}
                            onChange={(e) => updateForm("propertyType", e.target.value)}
                            className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                          >
                            <option>Single Family</option>
                            <option>Condo</option>
                            <option>Townhouse</option>
                            <option>Penthouse</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Selling Timeline</label>
                        <select
                          value={form.propertyTimeline}
                          onChange={(e) => updateForm("propertyTimeline", e.target.value)}
                          className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                        >
                          <option value="">Select a timeline...</option>
                          <option>Immediately</option>
                          <option>Within 1-3 months</option>
                          <option>Within 3-6 months</option>
                          <option>Within 6-12 months</option>
                          <option>Just exploring</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Property Description</label>
                        <textarea
                          value={form.propertyDescription}
                          onChange={(e) => updateForm("propertyDescription", e.target.value)}
                          placeholder="Tell us about any recent renovations, unique features, or anything else you'd like us to know..."
                          rows={3}
                          className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white resize-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 bg-secondary/50 rounded-sm text-center">
                      <p className="text-muted-foreground">
                        No additional details needed for {form.inquiryType === "buying" ? "buying" : "general"} inquiries.
                        Click Continue to review your inquiry.
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between pt-8">
                    <button
                      onClick={() => setStep("verify")}
                      className="px-6 py-3 text-sm font-medium text-muted-foreground hover:text-primary flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      onClick={() => setStep("review")}
                      className="px-8 py-3 bg-primary text-white text-sm font-semibold rounded-sm inline-flex items-center gap-2 hover:bg-primary/90 transition-all"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Review & Submit */}
              {step === "review" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-2xl font-display font-bold mb-2">Review Your Inquiry</h2>
                  <p className="text-muted-foreground mb-8">Please review the details below before submitting.</p>

                  <div className="space-y-6">
                    {/* Contact Info Review */}
                    <div className="p-6 bg-secondary/50 rounded-sm">
                      <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">Contact Information</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Name:</span>
                          <span className="ml-2 font-medium">{form.name}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Email:</span>
                          <span className="ml-2 font-medium">{form.email}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Phone:</span>
                          <span className="ml-2 font-medium">{form.phone}</span>
                          {otpVerified && <CheckCircle className="w-4 h-4 text-green-600 inline ml-1" />}
                        </div>
                        <div>
                          <span className="text-muted-foreground">Type:</span>
                          <span className="ml-2 font-medium capitalize">{form.inquiryType}</span>
                        </div>
                      </div>
                    </div>

                    {/* Message Review */}
                    <div className="p-6 bg-secondary/50 rounded-sm">
                      <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">Your Message</h3>
                      <p className="text-sm text-muted-foreground">{form.message}</p>
                    </div>

                    {/* Attached Property */}
                    {form.attachedProperty && (
                      <div className="p-6 bg-secondary/50 rounded-sm">
                        <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">Referenced Property</h3>
                        <div className="flex items-center gap-4">
                          <img
                            src={form.attachedProperty.images[0]}
                            alt={form.attachedProperty.title}
                            className="w-24 h-18 rounded-sm object-cover"
                          />
                          <div>
                            <p className="font-semibold">{form.attachedProperty.title}</p>
                            <p className="text-sm text-muted-foreground">{form.attachedProperty.address}</p>
                            <p className="text-sm font-semibold text-accent">{formatPriceFull(form.attachedProperty.price)}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Seller Property Details */}
                    {form.inquiryType === "selling" && form.propertyAddress && (
                      <div className="p-6 bg-secondary/50 rounded-sm">
                        <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">Your Property</h3>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div><span className="text-muted-foreground">Address:</span> <span className="font-medium">{form.propertyAddress}</span></div>
                          {form.propertyCity && <div><span className="text-muted-foreground">City:</span> <span className="font-medium">{form.propertyCity}</span></div>}
                          {form.propertyBeds && <div><span className="text-muted-foreground">Beds:</span> <span className="font-medium">{form.propertyBeds}</span></div>}
                          {form.propertyBaths && <div><span className="text-muted-foreground">Baths:</span> <span className="font-medium">{form.propertyBaths}</span></div>}
                          {form.propertySqft && <div><span className="text-muted-foreground">Sqft:</span> <span className="font-medium">{form.propertySqft}</span></div>}
                          {form.propertyTimeline && <div><span className="text-muted-foreground">Timeline:</span> <span className="font-medium">{form.propertyTimeline}</span></div>}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between pt-4">
                      <button
                        onClick={() => setStep("details")}
                        className="px-6 py-3 text-sm font-medium text-muted-foreground hover:text-primary flex items-center gap-2"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="px-10 py-3.5 bg-accent text-white text-sm font-semibold rounded-sm inline-flex items-center gap-2 hover:bg-accent/90 transition-all"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Inquiry
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Agent Card */}
                <div className="bg-white border border-border/50 rounded-sm p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&auto=format&q=80"
                      alt={realtorInfo.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold">{realtorInfo.name}</h3>
                      <p className="text-xs text-muted-foreground">Luxury Real Estate Specialist</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Phone className="w-4 h-4 text-accent" />
                      <a href={`tel:${realtorInfo.phone}`} className="hover:text-primary transition-colors">
                        {realtorInfo.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Mail className="w-4 h-4 text-accent" />
                      <a href={`mailto:${realtorInfo.email}`} className="hover:text-primary transition-colors">
                        {realtorInfo.email}
                      </a>
                    </div>
                    <div className="flex items-start gap-3 text-muted-foreground">
                      <MapPin className="w-4 h-4 text-accent mt-0.5" />
                      <span>
                        {realtorInfo.address}
                        <br />
                        {realtorInfo.city}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info Card */}
                <div className="bg-primary text-white p-6 rounded-sm">
                  <h3 className="font-display text-lg font-bold mb-3">What Happens Next?</h3>
                  <ul className="space-y-3 text-sm text-white/80">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">1</span>
                      I'll review your inquiry within 24 hours
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">2</span>
                      We'll schedule a call to discuss your needs
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">3</span>
                      I'll create a personalized plan just for you
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
