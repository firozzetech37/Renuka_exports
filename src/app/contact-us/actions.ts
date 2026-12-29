"use server";

import { createTransport } from "nodemailer";
import { site } from "@/lib/site";

const fields = ["name", "company", "email", "phone", "message"] as const;
type Values = Record<(typeof fields)[number], string>;
export type EnquiryState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Values>;
  values?: Values;
};

export async function sendEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Hidden field that only bots fill in.
  if (form.get("website")) return { status: "sent" };

  const values = Object.fromEntries(
    fields.map((f) => [f, String(form.get(f) ?? "").trim().slice(0, f === "message" ? 5000 : 200)]),
  ) as Values;

  const errors: Partial<Values> = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!values.company) errors.company = "Enter your company name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  // Any format is fine, as long as it has enough digits to be a phone number.
  if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number.";
  if (!values.message) errors.message = "Tell us what you would like made.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  const failed: EnquiryState = {
    status: "error",
    message: `Your enquiry could not be sent. Please email ${site.business.email} and we will reply from there.`,
    values,
  };

  const { GMAIL_USER, GMAIL_APP_PASSWORD, ENQUIRY_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("Enquiry not sent: set GMAIL_USER and GMAIL_APP_PASSWORD (see .env.example).");
    return failed;
  }
  const to = ENQUIRY_TO?.split(",").map((address) => address.trim()).filter(Boolean);

  try {
    const gmail = createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      // Google shows the app password in groups of four, but the spaces are not part of it.
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, "") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    });
    await gmail.sendMail({
      from: { name: "Renuka Exports website", address: GMAIL_USER },
      to: to?.length ? to : [site.business.email, site.director.email],
      replyTo: { name: values.name, address: values.email },
      subject: `Website enquiry: ${values.company}`.replace(/[\r\n]+/g, " "),
      text: fields.map((f) => `${f}: ${values[f]}`).join("\n"),
    });
    return { status: "sent" };
  } catch (error) {
    console.error("Enquiry not sent:", error);
    return failed;
  }
}
