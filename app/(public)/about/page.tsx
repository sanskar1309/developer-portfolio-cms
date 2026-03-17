import { redirect } from "next/navigation";

// About content now lives as a section on the homepage.
export default function AboutPage() {
  redirect("/#about");
}
