import { redirect } from "next/navigation";

// Contact section now lives on the homepage.
export default function ContactPage() {
  redirect("/#contact");
}
