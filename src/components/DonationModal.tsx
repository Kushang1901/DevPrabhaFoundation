"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  X,
  Heart,
  ShieldCheck,
  Phone,
  Mail,
  User,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  QrCode,
  Printer,
  Download,
  FileText,
  MapPin,
  Lock,
  ArrowRight,
  Sparkles,
  Clock,
  RefreshCw,
} from "lucide-react";
import confetti from "canvas-confetti";
import { BANK_DETAILS, TRUST_DETAILS } from "../data";

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  embedMode?: boolean;
}

export default function DonationModal({
  isOpen,
  onClose,
  embedMode = false,
}: DonationModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    pan: "",
    address: "",
  });

  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [frequency, setFrequency] = useState<"One Time" | "Monthly" | "Yearly">("One Time");
  const [dedicateChecked, setDedicateChecked] = useState(false);
  const [dedicateTo, setDedicateTo] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [receiveUpdates, setReceiveUpdates] = useState(true);

  const [amount, setAmount] = useState<number>(1100);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [step, setStep] = useState<"details" | "payment" | "success">("details");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [qrTimeLeft, setQrTimeLeft] = useState<number>(900); // 15 minutes
  const [qrNonce, setQrNonce] = useState<number>(() => Date.now());
  const [donationId, setDonationId] = useState<string>("");
  const [payableAmount, setPayableAmount] = useState<number | null>(null);
  const [isCreatingSession, setIsCreatingSession] = useState(false);
  const [isRegeneratingQr, setIsRegeneratingQr] = useState(false);
  const [confirmPhone, setConfirmPhone] = useState<string>("");
  const [isConfirmingMobile, setIsConfirmingMobile] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [receipt, setReceipt] = useState<{
    id: string;
    receiptId: string;
    date: string;
    amount: number;
    currency: "INR" | "USD";
    usdAmount?: number;
    frequency: string;
    dedicateTo?: string;
    isAnonymous: boolean;
    name: string;
    email: string;
    phone: string;
    pan: string;
    address: string;
    utrNumber: string;
    paymentMode: string;
    downloadUrl: string;
  } | null>(null);

  const USD_TO_INR = 85;
  const inrAmount = currency === "USD" ? Math.round(amount * USD_TO_INR) : amount;
  const fullName = `${formData.firstName} ${formData.lastName}`.trim();

  useEffect(() => {
    if (!showSuccessPopup) return;
    const timer = setTimeout(() => {
      setShowSuccessPopup(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, [showSuccessPopup]);

  useEffect(() => {
    if (step !== "payment" || isRegeneratingQr || qrTimeLeft <= 0) return;
    const interval = setInterval(() => {
      setQrTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [step, isRegeneratingQr, qrTimeLeft]);

  const isQrActive = step === "payment" && Boolean(donationId) && qrTimeLeft > 0;

  useEffect(() => {
    if (!isQrActive) return;

    let cancelled = false;
    const poll = async () => {
      try {
        const res = await fetch(`/api/donate/status?id=${encodeURIComponent(donationId)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data?.status === "expired") {
          setQrTimeLeft(0);
          return;
        }
        if (!cancelled && data?.status === "paid" && data?.invoice) {
          setReceipt({
            id: data.invoice.id,
            receiptId: data.invoice.invoiceNumber,
            date: data.invoice.date,
            amount: data.invoice.payableAmount ?? data.invoice.amount,
            currency: data.invoice.currency || "INR",
            usdAmount: data.invoice.usdAmount,
            frequency: data.invoice.frequency || "One Time",
            dedicateTo: data.invoice.dedicateTo || "",
            isAnonymous: Boolean(data.invoice.isAnonymous),
            name: data.invoice.donorName || (isAnonymous ? "Anonymous Well-Wisher" : fullName),
            email: formData.email,
            phone: formData.phone,
            pan: formData.pan || "N/A",
            address: formData.address || "N/A",
            utrNumber: data.invoice.upiRef,
            paymentMode: "Direct UPI (Auto-Verified)",
            downloadUrl: data.invoice.downloadUrl || `/api/invoice/${encodeURIComponent(donationId)}`,
          });
          setStep("success");
          setShowSuccessPopup(true);
          triggerConfetti();
        }
      } catch {
        // Ignore transient network errors during background polling
      }
    };

    poll();
    const interval = setInterval(poll, 3000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [isQrActive, donationId, formData.email, formData.phone, formData.pan, formData.address, fullName, isAnonymous]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const createPendingSession = async (): Promise<{ id: string; payableAmount: number } | null> => {
    const res = await fetch("/api/donate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: inrAmount,
        name: fullName,
        email: formData.email,
        phone: formData.phone,
        pan: formData.pan || "Not Provided",
        address: formData.address || "Not Provided",
        frequency,
        currency,
        ...(currency === "USD" ? { usdAmount: amount } : {}),
        ...(dedicateChecked && dedicateTo.trim() ? { dedicateTo: dedicateTo.trim() } : {}),
        isAnonymous,
        receiveUpdates,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data?.id) {
      setErrorMsg(data?.error || "Could not initialize payment session. Please try again.");
      return null;
    }
    return {
      id: data.id,
      payableAmount: Number(data.payableAmount ?? inrAmount),
    };
  };

  const handleRegenerateQr = async () => {
    setIsRegeneratingQr(true);
    setErrorMsg("");
    try {
      const session = await createPendingSession();
      if (session) {
        setDonationId(session.id);
        setPayableAmount(session.payableAmount);
        setQrNonce(Date.now());
        setQrTimeLeft(900);
      }
    } finally {
      setIsRegeneratingQr(false);
    }
  };

  if (!isOpen && !embedMode) return null;

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handlePresetSelect = (preset: number) => {
    // One-click select or deselect
    if (amount === preset && !customAmount) {
      setAmount(0);
      setCustomAmount("");
    } else {
      setAmount(preset);
      setCustomAmount("");
    }
  };

  const handleCustomChange = (val: string) => {
    // Only allow positive integers
    const cleaned = val.replace(/[^0-9]/g, "");
    setCustomAmount(cleaned);
    const parsed = parseFloat(cleaned);
    if (!isNaN(parsed) && parsed > 0) {
      setAmount(parsed);
    } else {
      setAmount(0);
    }
  };

  const validateDetails = () => {
    if (!formData.firstName.trim()) return "Please enter your first name.";
    if (!formData.lastName.trim()) return "Please enter your last name.";
    if (!formData.email.trim() || !formData.email.includes("@"))
      return "Please enter a valid email address.";
    if (!formData.phone.trim() || formData.phone.length < 10)
      return "Please enter a valid 10-digit mobile number.";
    if (amount <= 0)
      return `Please select or enter a donation amount greater than ${currency === "USD" ? "$0" : "₹0"}.`;
    return "";
  };

  const handleProceedToPayment = async () => {
    const error = validateDetails();
    if (error) {
      setErrorMsg(error);
      return;
    }
    setErrorMsg("");
    setIsCreatingSession(true);
    try {
      const session = await createPendingSession();
      if (!session) return;
      setDonationId(session.id);
      setPayableAmount(session.payableAmount);
      setQrNonce(Date.now());
      setQrTimeLeft(900);
      setStep("payment");
    } finally {
      setIsCreatingSession(false);
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#b45309", "#1b4332", "#166534", "#d97706"],
    });
  };

  const handleConfirmMobile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = confirmPhone.replace(/\D/g, "");
    if (cleaned.length < 10) {
      setErrorMsg("Please enter your 10-digit registered mobile number.");
      return;
    }

    setIsConfirmingMobile(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/donate/confirm-mobile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: donationId, phone: confirmPhone }),
      });
      const data = await res.json();
      if (!res.ok || !data?.invoice) {
        setErrorMsg(data?.error || "Could not verify mobile number. Please check and try again.");
        return;
      }

      setReceipt({
        id: data.invoice.id,
        receiptId: data.invoice.invoiceNumber,
        date: data.invoice.date,
        amount: data.invoice.payableAmount ?? data.invoice.amount,
        currency: data.invoice.currency || "INR",
        usdAmount: data.invoice.usdAmount,
        frequency: data.invoice.frequency || "One Time",
        dedicateTo: data.invoice.dedicateTo || "",
        isAnonymous: Boolean(data.invoice.isAnonymous),
        name: data.invoice.donorName || (isAnonymous ? "Anonymous Well-Wisher" : fullName),
        email: formData.email,
        phone: formData.phone,
        pan: formData.pan || "N/A",
        address: formData.address || "N/A",
        utrNumber: data.invoice.upiRef,
        paymentMode: "Direct UPI Transfer",
        downloadUrl: data.invoice.downloadUrl || `/api/invoice/${encodeURIComponent(donationId)}`,
      });
      setStep("success");
      setShowSuccessPopup(true);
      triggerConfetti();
    } catch (err: any) {
      setErrorMsg(err?.message || "Network error while generating invoice.");
    } finally {
      setIsConfirmingMobile(false);
    }
  };

  const amountToWords = (num: number): string => {
    const a = [
      "", "One ", "Two ", "Three ", "Four ", "Five ", "Six ", "Seven ", "Eight ", "Nine ", "Ten ",
      "Eleven ", "Twelve ", "Thirteen ", "Fourteen ", "Fifteen ", "Sixteen ", "Seventeen ", "Eighteen ", "Nineteen "
    ];
    const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    if (num === 0) return "Zero Rupees Only";
    const numStr = num.toString();
    if (numStr.length > 9) return `Rupees ${num.toLocaleString("en-IN")} Only`;

    const n = ("000000000" + num).slice(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!n) return `Rupees ${num.toLocaleString("en-IN")} Only`;

    let str = "";
    str += Number(n[1]) !== 0 ? (a[Number(n[1])] || b[Number(n[1][0])] + " " + a[Number(n[1][1])]) + "Crore " : "";
    str += Number(n[2]) !== 0 ? (a[Number(n[2])] || b[Number(n[2][0])] + " " + a[Number(n[2][1])]) + "Lakh " : "";
    str += Number(n[3]) !== 0 ? (a[Number(n[3])] || b[Number(n[3][0])] + " " + a[Number(n[3][1])]) + "Thousand " : "";
    str += Number(n[4]) !== 0 ? (a[Number(n[4])] || b[Number(n[4][0])] + " " + a[Number(n[4][1])]) + "Hundred " : "";
    str += Number(n[5]) !== 0 ? (str !== "" ? "and " : "") + (a[Number(n[5])] || b[Number(n[5][0])] + " " + a[Number(n[5][1])]) : "";

    return "Rupees " + str.trim() + " Only";
  };

  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);

  const captureReceiptCanvas = async () => {
    if (!receiptRef.current) return null;
    const html2canvas = (await import("html2canvas-pro")).default;
    return await html2canvas(receiptRef.current, {
      scale: 2.5,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
    });
  };

  const handlePrintReceipt = async () => {
    if (!receipt || !receiptRef.current) return;
    setIsPrinting(true);
    try {
      const canvas = await captureReceiptCanvas();
      if (!canvas) return;
      const imgData = canvas.toDataURL("image/png");

      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow?.document;
      if (!doc) return;

      doc.open();
      doc.write(`<!DOCTYPE html>
<html>
<head>
  <title>Donation Receipt - ${receipt.receiptId}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 0; background: #ffffff; display: flex; justify-content: center; align-items: flex-start; }
    img { width: 100%; max-width: 100%; height: auto; display: block; }
  </style>
</head>
<body>
  <img id="receipt-print-img" src="${imgData}" alt="Donation Receipt" />
</body>
</html>`);
      doc.close();

      const imgEl = doc.getElementById("receipt-print-img") as HTMLImageElement | null;
      const triggerPrint = () => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        setTimeout(() => {
          if (document.body.contains(iframe)) {
            document.body.removeChild(iframe);
          }
        }, 1500);
      };

      if (imgEl && !imgEl.complete) {
        imgEl.onload = triggerPrint;
      } else {
        setTimeout(triggerPrint, 150);
      }
    } catch (err) {
      console.error("Print receipt error:", err);
      window.print();
    } finally {
      setIsPrinting(false);
    }
  };

  const handleDownloadReceiptPdf = async () => {
    if (!receipt) return;
    setIsGeneratingPdf(true);
    try {
      const url = receipt.downloadUrl || `/api/invoice/${encodeURIComponent(receipt.id)}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Invoice PDF is not ready yet.");
      }
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      const safeId = receipt.receiptId.replace(/[^A-Za-z0-9_-]/g, "_");
      link.download = `DevPrabha_Invoice_${safeId}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("PDF generation error:", err);
      setErrorMsg("Could not download PDF. Please try again or use Print Receipt.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Live Dynamic Server-Generated QR Code (Zero Bank Account Details Exposed to Client Browser)
  const effectivePayableAmount = payableAmount ?? inrAmount;
  const idParam = donationId ? `&id=${encodeURIComponent(donationId)}` : "";
  const qrCodeUrl = `/api/qr?amount=${encodeURIComponent(effectivePayableAmount.toFixed(2))}${idParam}&t=${qrNonce}`;
  const upiIntentUri = `/api/pay?amount=${encodeURIComponent(effectivePayableAmount.toFixed(2))}${idParam}`;

  const content = (
    <div className="w-full bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl">
      {/* Top Banner / Progress Indicator */}
      <div className="bg-[#1b4332] text-white px-6 py-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-amber-300">
            <Heart size={20} className="fill-amber-300" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg tracking-tight">
              Direct Contribution to Dev Prabha Foundation
            </h2>
            <p className="text-xs text-stone-300">
              100% Direct Account Transfer • Zero Intermediary Gateway Fee
            </p>
          </div>
        </div>

        {!embedMode && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Close"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Step Tracker */}
      <div className="bg-[#f5f2eb] border-b border-[#e7e5e4] px-6 py-3 flex items-center justify-between text-xs font-semibold text-stone-500">
        <div
          className={`flex items-center space-x-1.5 ${step === "details" ? "text-[#b45309] font-bold" : "text-stone-600"
            }`}
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === "details"
                ? "bg-[#b45309] text-white"
                : "bg-stone-200 text-stone-700"
              }`}
          >
            1
          </span>
          <span>Donor Details</span>
        </div>
        <ChevronRight size={14} className="text-stone-400" />
        <div
          className={`flex items-center space-x-1.5 ${step === "payment" ? "text-[#b45309] font-bold" : "text-stone-600"
            }`}
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === "payment"
                ? "bg-[#b45309] text-white"
                : "bg-stone-200 text-stone-700"
              }`}
          >
            2
          </span>
          <span>Direct Payment (UPI / Bank)</span>
        </div>
        <ChevronRight size={14} className="text-stone-400" />
        <div
          className={`flex items-center space-x-1.5 ${step === "success" ? "text-emerald-600 font-bold" : "text-slate-600"
            }`}
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === "success"
                ? "bg-emerald-600 text-white"
                : "bg-slate-200 text-slate-700"
              }`}
          >
            3
          </span>
          <span>80G Receipt</span>
        </div>
      </div>

      {/* Step 1: Donor & Amount Details */}
      {step === "details" && (
        <div className="p-6 md:p-8 space-y-6">
          {/* Quote Banner */}
          <div className="bg-[#faf8f5] border-l-4 border-[#b45309] rounded-r-2xl px-4 py-3 text-xs sm:text-sm italic font-medium text-stone-700">
            &ldquo;Those who wants to serve the God, must serve the Humanity first&rdquo;
          </div>

          {/* Currency & Frequency Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select Currency
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["INR", "USD"] as const).map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => {
                      setCurrency(cur);
                      setCustomAmount("");
                      setAmount(cur === "INR" ? 1100 : 50);
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                      currency === cur
                        ? "bg-[#1b4332] text-white border-[#1b4332] shadow-soft"
                        : "bg-[#faf8f5] text-stone-700 border-[#e7e5e4] hover:bg-[#f5f2eb]"
                    }`}
                  >
                    {cur === "INR" ? "₹ INR (Indian)" : "$ USD (USA)"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Donation Frequency
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["One Time", "Monthly", "Yearly"] as const).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setFrequency(freq)}
                    className={`py-2.5 px-2 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                      frequency === freq
                        ? "bg-[#fef3c7] text-[#b45309] border-[#b45309] shadow-soft"
                        : "bg-[#faf8f5] text-stone-700 border-[#e7e5e4] hover:bg-[#f5f2eb]"
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Amount Presets */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Donation Amount ({currency === "INR" ? "Rs. Indian" : "$ USA"})
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {(currency === "INR"
                ? [1100, 5000, 11000, 25000, 51000, 101000]
                : [50, 100, 250, 500, 1000, 5000, 10000]
              ).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePresetSelect(preset)}
                  className={`py-3 px-3 rounded-2xl font-bold text-center border transition-all cursor-pointer ${amount === preset && !customAmount
                      ? "bg-[#fef3c7] border-[#b45309] text-[#b45309] shadow-soft scale-[1.02]"
                      : "bg-[#faf8f5] border-[#e7e5e4] text-stone-700 hover:bg-[#f5f2eb] hover:border-stone-300"
                    }`}
                >
                  {currency === "INR"
                    ? `₹${preset.toLocaleString("en-IN")}`
                    : `$${preset.toLocaleString("en-US")}`}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mt-3 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-stone-400 text-base">
                {currency === "INR" ? "₹" : "$"}
              </span>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder={
                  currency === "INR"
                    ? "Your Donation Amount in Rs. (e.g. 21000)"
                    : "Your Donation Amount in $ (e.g. 150)"
                }
                value={customAmount}
                onChange={(e) => handleCustomChange(e.target.value)}
                className={`w-full pl-9 pr-10 py-3 bg-[#faf8f5] border rounded-2xl text-sm font-semibold focus:outline-none transition-all text-stone-800 ${customAmount && amount > 0
                    ? "border-[#b45309] bg-[#fffbeb] ring-2 ring-amber-500/20"
                    : "border-[#e7e5e4] focus:border-[#b45309] focus:ring-2 focus:ring-amber-500/20"
                  }`}
              />
              {customAmount && (
                <button
                  type="button"
                  onClick={() => handleCustomChange("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200/60 transition-colors"
                  aria-label="Clear custom amount"
                >
                  <X size={15} />
                </button>
              )}
            </div>
            {currency === "USD" && amount > 0 && (
              <p className="text-[11px] text-stone-500 mt-1.5 font-medium">
                Approx. UPI transfer value: <strong className="text-[#1b4332]">₹{inrAmount.toLocaleString("en-IN")}</strong> (at 1 USD ≈ ₹{USD_TO_INR})
              </p>
            )}
          </div>

          {/* Dedication Option */}
          <div className="bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl p-4 space-y-3">
            <label className="flex items-center space-x-2.5 cursor-pointer text-xs font-semibold text-stone-700">
              <input
                type="checkbox"
                checked={dedicateChecked}
                onChange={(e) => setDedicateChecked(e.target.checked)}
                className="w-4 h-4 rounded border-stone-300 text-[#b45309] focus:ring-[#b45309]"
              />
              <span>Dedicate my donation in honour or in memory of someone</span>
            </label>
            {dedicateChecked && (
              <input
                type="text"
                placeholder="Enter name of person being honoured / remembered"
                value={dedicateTo}
                onChange={(e) => setDedicateTo(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-[#b45309]"
              />
            )}
          </div>

          {/* Donor Fields */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center space-x-1">
                  <User size={13} className="text-slate-400" />
                  <span>First Name *</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center space-x-1">
                  <User size={13} className="text-slate-400" />
                  <span>Last Name *</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Kumar"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center space-x-1">
                  <Mail size={13} className="text-slate-400" />
                  <span>Email (Receipt emailed here) *</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. ramesh@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center space-x-1">
                  <Phone size={13} className="text-slate-400" />
                  <span>Phone / Mobile *</span>
                </label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center space-x-1">
                  <FileText size={13} className="text-slate-400" />
                  <span>PAN Number (for 80G, Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. ABCDE1234F"
                  maxLength={10}
                  value={formData.pan}
                  onChange={(e) =>
                    setFormData({ ...formData, pan: e.target.value.toUpperCase() })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-mono uppercase focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center space-x-1">
                  <MapPin size={13} className="text-slate-400" />
                  <span>Postal Address (Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="City, State, Pin Code"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>
            </div>

            {/* Preference Checkboxes */}
            <div className="space-y-2 pt-1">
              <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-stone-600">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded border-stone-300 text-[#1b4332] focus:ring-[#1b4332]"
                />
                <span>Make my donation anonymous</span>
              </label>
              <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-stone-600">
                <input
                  type="checkbox"
                  checked={receiveUpdates}
                  onChange={(e) => setReceiveUpdates(e.target.checked)}
                  className="w-4 h-4 rounded border-stone-300 text-[#1b4332] focus:ring-[#1b4332]"
                />
                <span>I agree to receive other communication from Dev Prabha Foundation in future.</span>
              </label>
            </div>
          </div>

          {/* Tax Exemption Note */}
          <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 flex items-start space-x-3">
            <ShieldCheck size={20} className="text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-900 leading-relaxed">
              <strong className="font-bold block text-emerald-800 mb-0.5">
                Tax Exemption under Section 80G of Income Tax Act:
              </strong>
              Donations to Dev Prabha Foundation are 50% tax exempt under Section
              80G. An official e-receipt will be generated immediately after your
              transfer confirmation.
            </div>
          </div>

          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-center space-x-2 text-rose-700 text-xs font-semibold">
              <AlertCircle size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Next Button */}
          <button
            type="button"
            disabled={isCreatingSession}
            onClick={handleProceedToPayment}
            className="w-full bg-[#b45309] hover:bg-[#92400e] disabled:opacity-75 text-white font-bold py-3.5 px-6 rounded-2xl shadow-soft-lg flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] cursor-pointer"
          >
            <span>
              {isCreatingSession
                ? "Preparing Secure QR..."
                : `Proceed to Pay ${currency === "USD" ? `$${amount.toLocaleString("en-US")} (₹${inrAmount.toLocaleString("en-IN")})` : `₹${inrAmount.toLocaleString("en-IN")}`}`}
            </span>
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* Step 2: Payment Options & Transfer Confirmation */}
      {step === "payment" && (
        <div className="p-6 md:p-8 space-y-6">
          {/* Amount summary pill */}
          <div className="bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-medium block">
                {frequency} Contribution for:
              </span>
              <strong className="text-stone-800 text-sm font-bold">
                {isAnonymous ? "Anonymous Well-Wisher" : fullName} ({formData.phone})
              </strong>
              {dedicateChecked && dedicateTo.trim() && (
                <span className="block text-[11px] text-[#b45309] font-semibold mt-0.5">
                  In honour/memory of: {dedicateTo.trim()}
                </span>
              )}
            </div>
            <div className="text-right">
              <span className="text-xs text-stone-500 font-medium block">
                Amount to Transfer:
              </span>
              <span className="text-2xl font-display font-extrabold text-[#1b4332]">
                ₹{effectivePayableAmount.toLocaleString("en-IN", { minimumFractionDigits: effectivePayableAmount % 1 !== 0 ? 2 : 0, maximumFractionDigits: 2 })}
              </span>
              {currency === "USD" && (
                <span className="block text-[11px] text-stone-500 font-semibold">
                  (${amount.toLocaleString("en-US")} USD)
                </span>
              )}
            </div>
          </div>

          {/* Official UPI & QR Code Scan Payment View */}
          <div className="space-y-4">
            <div className="bg-[#faf8f5] border border-[#e7e5e4] rounded-3xl p-5 flex flex-col md:flex-row items-center gap-6">
              {/* QR Code Container with 7:30 Expiry Timer */}
              <div className="bg-white p-4 rounded-2xl border border-[#e7e5e4] shadow-soft shrink-0 text-center w-56">
                {isRegeneratingQr ? (
                  <div className="w-48 h-48 mx-auto flex flex-col items-center justify-center space-y-2.5 bg-[#faf8f5] rounded-xl border border-dashed border-stone-300">
                    <RefreshCw size={28} className="text-[#1b4332] animate-spin" />
                    <span className="text-xs font-bold text-[#1b4332]">
                      Generating New QR...
                    </span>
                  </div>
                ) : qrTimeLeft > 0 ? (
                  <>
                    <img
                      src={qrCodeUrl}
                      alt="Dev Prabha Foundation UPI QR"
                      className="w-48 h-48 object-contain rounded-lg mx-auto"
                    />
                    <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mt-2">
                      Scan with any UPI App
                    </span>
                    <div
                      className={`mt-2 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold ${
                        qrTimeLeft <= 60
                          ? "bg-rose-50 text-rose-700 border border-rose-200"
                          : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      }`}
                    >
                      <Clock size={12} />
                      <span>QR Valid: {formatTimer(qrTimeLeft)}</span>
                    </div>
                  </>
                ) : (
                  <div className="w-48 h-48 mx-auto flex flex-col items-center justify-center space-y-3 bg-rose-50/70 rounded-xl border border-rose-200 p-3">
                    <Clock size={28} className="text-rose-600" />
                    <div>
                      <p className="text-xs font-extrabold text-rose-900">
                        QR Code Expired
                      </p>
                      <p className="text-[10px] text-rose-700 mt-0.5">
                        Session timed out after 7:30 min
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRegenerateQr}
                      className="bg-[#1b4332] hover:bg-[#143527] text-white text-[11px] font-bold px-3.5 py-2 rounded-xl shadow-soft flex items-center space-x-1.5 transition-all cursor-pointer"
                    >
                      <RefreshCw size={12} />
                      <span>Generate New QR</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Direct UPI Information */}
              <div className="space-y-3 flex-1 text-left w-full">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                    Beneficiary Account Status
                  </span>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="bg-emerald-50 text-emerald-800 px-3 py-1.5 border border-emerald-200 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow-sm">
                      <ShieldCheck size={14} className="text-emerald-600" />
                      <span>Official Public Charitable Trust Account (PNB)</span>
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Payee Name
                  </span>
                  <strong className="text-xs text-slate-800">
                    {BANK_DETAILS.accountName}
                  </strong>
                </div>

                <div className="pt-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Pay Directly via Mobile Apps:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={upiIntentUri}
                      className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 shadow-sm flex items-center space-x-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span>Google Pay</span>
                    </a>
                    <a
                      href={upiIntentUri}
                      className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 shadow-sm flex items-center space-x-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-purple-600" />
                      <span>PhonePe</span>
                    </a>
                    <a
                      href={upiIntentUri}
                      className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 shadow-sm flex items-center space-x-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-cyan-600" />
                      <span>Paytm</span>
                    </a>
                    <a
                      href={upiIntentUri}
                      className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 shadow-sm flex items-center space-x-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      <span>BHIM UPI</span>
                    </a>
                  </div>
                </div>

                <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 block">
                    Quick Steps to Donate &amp; Get Invoice
                  </span>
                  <ol className="text-[11px] text-amber-950/90 space-y-1 list-decimal list-inside">
                    <li>
                      <strong>Scan the QR code</strong> (or tap a UPI app above) and pay{" "}
                      <strong>
                        ₹{effectivePayableAmount.toLocaleString("en-IN", { minimumFractionDigits: effectivePayableAmount % 1 !== 0 ? 2 : 0, maximumFractionDigits: 2 })}
                      </strong>.
                    </li>
                    <li>
                      <strong>After payment</strong>, enter your mobile number below to immediately download your 80G invoice.
                    </li>
                  </ol>
                </div>

                {donationId && qrTimeLeft > 0 && (
                  <div className="pt-1 flex items-center space-x-2 text-[11px] text-emerald-800 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>
                      Session active (Ref: DPF-{donationId.slice(-6).toUpperCase()})
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Post-Payment Mobile Confirmation for Immediate Invoice */}
          <form
            onSubmit={handleConfirmMobile}
            className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-3"
          >
            <div className="flex items-start space-x-2.5">
              <CheckCircle size={16} className="text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-xs font-bold text-emerald-950 block">
                  {qrTimeLeft > 0
                    ? "Completed Payment? Enter Mobile Number to Download Invoice"
                    : "Payment Session Expired"}
                </strong>
                <p className="text-[11px] text-emerald-900/80 leading-relaxed mt-0.5">
                  {qrTimeLeft > 0
                    ? "Enter the 10-digit mobile number you provided in donor details to generate and download your official 80G invoice PDF immediately."
                    : "This 15-minute QR session has expired. Click 'Generate New QR' above to start a fresh payment session."}
                </p>
              </div>
            </div>

            {qrTimeLeft > 0 && (
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={15}
                  placeholder="Enter your 10-digit mobile number"
                  value={confirmPhone}
                  onChange={(e) => setConfirmPhone(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-white border border-emerald-300 rounded-xl text-xs font-mono tracking-wider text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
                <button
                  type="submit"
                  disabled={isConfirmingMobile}
                  className="bg-[#1b4332] hover:bg-[#143527] disabled:opacity-70 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-soft transition-all flex items-center justify-center space-x-1.5 shrink-0 cursor-pointer"
                >
                  <Download size={14} className="text-emerald-300" />
                  <span>
                    {isConfirmingMobile ? "Generating Invoice..." : "Get Invoice PDF"}
                  </span>
                </button>
              </div>
            )}
          </form>

          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-center space-x-2 text-rose-700 text-xs font-semibold">
              <AlertCircle size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => setStep("details")}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              ← Edit Donor Info
            </button>
          </div>
        </div>
      )}

      {/* Auto-Dismissing "Donation Successful!" Pop-up Overlay */}
      {showSuccessPopup && receipt && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-stone-950/65 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-7 sm:p-8 max-w-md w-full text-center shadow-2xl border border-emerald-200 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm ring-8 ring-emerald-50">
              <CheckCircle size={36} />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] font-mono uppercase tracking-widest font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                Payment Verified
              </span>
              <h3 className="font-display font-black text-2xl text-[#1b4332] tracking-tight">
                Donation Successful!
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Thank you, <strong>{receipt.name}</strong>! Your{" "}
                <strong>{receipt.frequency}</strong> contribution of{" "}
                <strong className="text-[#1b4332]">
                  ₹{receipt.amount.toLocaleString("en-IN")}
                </strong>{" "}
                has been recorded.
              </p>
            </div>
            <div className="bg-[#faf8f5] rounded-2xl p-3 border border-[#e7e5e4] text-[11px] text-stone-600 space-y-1">
              <div>
                <strong>UTR / Ref:</strong>{" "}
                <span className="font-mono text-stone-800">{receipt.utrNumber}</span>
              </div>
              <div>
                <strong>Receipt No:</strong>{" "}
                <span className="font-mono text-stone-800">{receipt.receiptId}</span>
              </div>
            </div>
            <div className="space-y-2 pt-1">
              <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all duration-[2800ms] ease-linear w-full"
                  style={{ animation: "pulse 1.5s infinite" }}
                />
              </div>
              <p className="text-[11px] text-stone-400 font-medium">
                Opening your official Section 80G receipt...
              </p>
              <button
                type="button"
                onClick={() => setShowSuccessPopup(false)}
                className="text-xs font-bold text-[#1b4332] hover:text-[#b45309] underline cursor-pointer"
              >
                View Receipt Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Official 80G E-Receipt */}
      {step === "success" && receipt && (
        <div className="p-6 md:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle size={28} />
            </div>
            <h3 className="font-display font-black text-2xl text-slate-900 tracking-tight">
              Thank You for Your Generous Support!
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Your contribution directly empowers our free medical camps, hospital
              construction, child education, and women skilling programs.
            </p>
          </div>

          {/* Official Printable 80G Receipt Card */}
          <div
            id="printable-donation-receipt"
            ref={receiptRef}
            className="receipt-printable bg-slate-50 border border-slate-300 rounded-2xl p-6 space-y-4 shadow-sm text-left"
          >
            {/* Trust Header */}
            <div className="border-b border-slate-300 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="mb-2">
                  <img
                    src="/images/triallogo-3.png"
                    alt="Dev Prabha Foundation"
                    className="h-12 sm:h-14 w-auto object-contain"
                  />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#b45309] block">
                  Official Donation Acknowledgment
                </span>
                <h4 className="font-display font-black text-lg text-[#1b4332] tracking-tight">
                  {TRUST_DETAILS.ngoName}
                </h4>
                <p className="text-[11px] text-slate-600">
                  {TRUST_DETAILS.registeredOffice}
                </p>
              </div>
              <div className="text-left sm:text-right text-[11px] text-slate-600 space-y-0.5">
                <div>
                  <strong>Receipt No:</strong> {receipt.receiptId}
                </div>
                <div>
                  <strong>Date:</strong> {receipt.date}
                </div>
                <div>
                  <strong>NGO Darpan ID:</strong> {TRUST_DETAILS.darpanId}
                </div>
              </div>
            </div>

            {/* Legal Badges */}
            <div className="bg-white p-3 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] text-slate-600">
              <div>
                <span className="block text-slate-400 font-bold uppercase">
                  Trust Reg. No.
                </span>
                <strong>{TRUST_DETAILS.registrationNumber}</strong>
              </div>
              <div>
                <span className="block text-slate-400 font-bold uppercase">
                  12A Registration
                </span>
                <strong className="truncate block" title={TRUST_DETAILS.section12A}>
                  {TRUST_DETAILS.section12A}
                </strong>
              </div>
              <div>
                <span className="block text-slate-400 font-bold uppercase">
                  80G Exemption No.
                </span>
                <strong className="truncate block" title={TRUST_DETAILS.section80G}>
                  {TRUST_DETAILS.section80G}
                </strong>
              </div>
            </div>

            {/* Donor & Amount Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
              <div className="space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">
                  Donor Details
                </span>
                <div>
                  <strong>Name:</strong> {receipt.name}
                </div>
                <div>
                  <strong>Mobile:</strong> {receipt.phone}
                </div>
                <div>
                  <strong>Email:</strong> {receipt.email}
                </div>
                {receipt.address && receipt.address !== "N/A" && (
                  <div>
                    <strong>Address:</strong> {receipt.address}
                  </div>
                )}
              </div>

              <div className="space-y-1 sm:text-right">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">
                  Contribution Summary
                </span>
                <div className="text-2xl font-display font-extrabold text-emerald-700">
                  ₹{receipt.amount.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] font-bold text-emerald-800 italic">
                  {amountToWords(receipt.amount)}
                </div>
                <div className="text-[11px] text-slate-600 pt-1">
                  <strong>Frequency:</strong> {receipt.frequency}
                </div>
                {receipt.dedicateTo && (
                  <div className="text-[11px] text-slate-600">
                    <strong>Dedicated To:</strong> {receipt.dedicateTo}
                  </div>
                )}
                <div className="text-[11px] text-slate-600">
                  <strong>Transfer Mode:</strong> {receipt.paymentMode}
                </div>
                <div className="text-[11px] text-slate-600">
                  <strong>UTR / Reference ID:</strong> {receipt.utrNumber}
                </div>
              </div>
            </div>

            {/* Verification Stamp & Authorised Signatory */}
            <div className="border-t border-slate-200 pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2 text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl text-left">
                <ShieldCheck size={20} className="text-emerald-700 shrink-0" />
                <div>
                  <strong className="block text-[11px] text-emerald-900 font-extrabold tracking-wide">
                    VERIFIED OFFICIAL 80G RECEIPT
                  </strong>
                  <span className="text-[10px] text-emerald-700">
                    50% Tax Exemption under Section 80G(5)(vi) • IT Act 1961
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right text-[11px]">
                <div className="font-display font-black text-stone-800 tracking-tight">
                  Authorised Signatory
                </div>
                <span className="text-[10px] text-stone-500">
                  Dev Prabha Foundation
                </span>
              </div>
            </div>

            {/* Trust Declaration */}
            <div className="border-t border-slate-200 pt-3 text-[10px] text-slate-500 leading-relaxed italic">
              * This is a computer-generated donation confirmation receipt for
              Dev Prabha Foundation. Donations are eligible for deduction under
              Section 80G(5)(vi) of the Income Tax Act, 1961. Formal certificate
              Form 10BE will be dispatched to your registered email at the end of
              the financial quarter.
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              disabled={isPrinting || isGeneratingPdf}
              onClick={handlePrintReceipt}
              className="flex-1 bg-[#1b4332] hover:bg-[#143527] disabled:opacity-70 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-soft transition-all cursor-pointer"
            >
              <Printer size={16} />
              <span>{isPrinting ? "Preparing Print..." : "Print Receipt"}</span>
            </button>

            <button
              type="button"
              disabled={isGeneratingPdf || isPrinting}
              onClick={handleDownloadReceiptPdf}
              className="flex-1 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-70 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-soft transition-all cursor-pointer"
            >
              <Download size={16} />
              <span>{isGeneratingPdf ? "Generating PDF..." : "Download Receipt PDF"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setStep("details");
                setDonationId("");
                setPayableAmount(null);
                setConfirmPhone("");
              }}
              className="sm:w-auto px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-colors"
            >
              <Sparkles size={14} className="text-orange-500" />
              <span>New</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (embedMode) {
    return content;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {content}
      </div>
    </div>
  );
}
