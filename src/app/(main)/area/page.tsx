import { redirect } from "next/navigation";

// The area picker (Figma M37) is a sheet/modal opened from the home feed and search, not a page.
export default function AreaPage() {
  redirect("/");
}
