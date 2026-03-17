import { redirect } from "next/navigation";

// Projects grid now lives as a section on the homepage.
export default function ProjectsPage() {
  redirect("/#projects");
}
