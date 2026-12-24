import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/lib/auth-config";

export async function getSession() {
  return await getServerSession(authOptions);
}

// Comma-separated emails that can manage site content. Override with OWNER_EMAILS.
const ownerEmails = (process.env.OWNER_EMAILS || "xiaoleluo2@gmail.com")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function isOwner(email?: string | null) {
  return !!email && ownerEmails.includes(email.toLowerCase());
}
