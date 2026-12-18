"use server";

import {
  sendContactEnquiry,
  sendPaymentVerifiedEmail,
  type Receipt,
} from "../lib/email";
import { verifyOrderToken } from "../lib/verify-token";
import {
  CITIES,
  MAX_RECEIPT_BYTES,
  PAYMENT_METHODS,
  PRODUCTS,
  RECEIPT_TYPES,
  todayInPakistan,
  type PaymentMethod,
  MAX_QUANTITY,
  deliveryProblem,
  describeOrder,
  formatPKR,
  orderTotal,
  qtyField,
  type OrderItems,
} from "../lib/order";

export type FormState = {
  status: "idle" | "success" | "error";
  message: string;
};

const field = (formData: FormData, key: string) =>
  String(formData.get(key) ?? "").trim();

export async function submitContact(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  // Honeypot: real users never fill this hidden field.
  if (field(formData, "company")) {
    return {
      status: "success",
      message: "Thank you! Your order request has been received.",
    };
  }

  const name = field(formData, "name");
  const phone = field(formData, "phone");
  const email = field(formData, "email");
  const city = field(formData, "city");
  const address = field(formData, "address");
  const deliveryDate = field(formData, "deliveryDate");
  const notes = field(formData, "notes");
  const payment = field(formData, "payment");

  if (!name || !phone || !city || !address) {
    return {
      status: "error",
      message:
        "Please fill in your name, mobile number, city and delivery address.",
    };
  }

  // Email is optional; when given it must look right.
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "That email doesn't look right." };
  }

  if (phone.replace(/\D/g, "").length < 7) {
    return { status: "error", message: "Please enter a valid telephone number." };
  }

  if (!CITIES.includes(city)) {
    return { status: "error", message: "Please choose your city from the list." };
  }

  const items: OrderItems = {};
  for (const p of PRODUCTS) {
    const raw = field(formData, qtyField(p));
    if (!raw) continue;
    const n = Number(raw);
    if (!/^\d+$/.test(raw) || n > MAX_QUANTITY) {
      return {
        status: "error",
        message: `Please enter a quantity between 0 and ${MAX_QUANTITY} for ${p}.`,
      };
    }
    if (n > 0) items[p] = n;
  }
  if (Object.keys(items).length === 0) {
    return {
      status: "error",
      message: "Please add at least one item (eggs or achaar) to your order.",
    };
  }

  const deliveryError = deliveryProblem(city, items);
  if (deliveryError) {
    return { status: "error", message: deliveryError };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate)) {
    return { status: "error", message: "Please choose a delivery date." };
  }
  if (deliveryDate < todayInPakistan()) {
    return {
      status: "error",
      message: "The delivery date can't be in the past. Please pick today or a later date.",
    };
  }

  if (!(PAYMENT_METHODS as readonly string[]).includes(payment)) {
    return { status: "error", message: "Please choose a payment method." };
  }

  if (address.length > 1000 || notes.length > 3000) {
    return {
      status: "error",
      message: "Your address or notes are too long. Please shorten them.",
    };
  }

  // Optional payment receipt, only meaningful for bank transfers.
  let receipt: Receipt | undefined;
  const upload = formData.get("receipt");
  if (
    payment === "Bank Transfer" &&
    upload instanceof File &&
    upload.size > 0
  ) {
    if (!(RECEIPT_TYPES as readonly string[]).includes(upload.type)) {
      return {
        status: "error",
        message: "The receipt must be a JPG, PNG, WebP image or a PDF.",
      };
    }
    if (upload.size > MAX_RECEIPT_BYTES) {
      return {
        status: "error",
        message: "The receipt file is over 5 MB. Please upload a smaller one.",
      };
    }
    receipt = {
      filename: upload.name || "receipt",
      contentType: upload.type,
      content: Buffer.from(await upload.arrayBuffer()),
    };
  }

  let ref: string;
  try {
    ref = await sendContactEnquiry(
      {
        name,
        phone,
        email,
        city,
        address,
        product: `${describeOrder(items)} (est. ${formatPKR(orderTotal(items))})`,
        deliveryDate,
        notes,
        payment: payment as PaymentMethod,
      },
      receipt
    );
  } catch (err) {
    console.error("[contact-form] failed to send enquiry", err);
    return {
      status: "error",
      message:
        "Sorry, we couldn't send your order right now. Please try again or WhatsApp us at +92 321 7337 443.",
    };
  }

  return {
    status: "success",
    message: email
      ? `Thank you! Your order request ${ref} has been received and a confirmation is on its way to ${email}. We'll confirm pricing and your delivery slot within one business day.`
      : `Thank you! Your order request ${ref} has been received. We'll call or WhatsApp you on ${phone} within one business day to confirm pricing and your delivery slot.`,
  };
}

/**
 * Team-only: triggered from the "Verify payment" page linked in the
 * bank-transfer notification email. Emails the customer that their payment
 * was verified and the order is confirmed.
 */
export async function confirmPaymentVerified(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const token = field(formData, "token");
  const result = verifyOrderToken(token);
  if (!result.ok) {
    return {
      status: "error",
      message:
        result.reason === "expired"
          ? "This verification link has expired."
          : "This verification link is not valid.",
    };
  }

  try {
    await sendPaymentVerifiedEmail(result.payload);
  } catch (err) {
    console.error("[verify-payment] failed to send confirmation", err);
    return {
      status: "error",
      message:
        "Couldn't send the confirmation email right now. Please try again in a minute.",
    };
  }

  return {
    status: "success",
    message: result.payload.email
      ? `Payment for order ${result.payload.ref} marked as verified. ${result.payload.name} has been emailed at ${result.payload.email}, and the team has been notified.`
      : `Payment for order ${result.payload.ref} marked as verified and the team has been notified. ${result.payload.name} gave no email address, so let them know on ${result.payload.phone}.`,
  };
}

export async function subscribeNewsletter(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid) {
    return { status: "error", message: "Enter a valid email address." };
  }
  console.log("[newsletter] subscribe", email);
  return {
    status: "success",
    message: "You're in! Watch your inbox for fresh-from-the-coop updates.",
  };
}
