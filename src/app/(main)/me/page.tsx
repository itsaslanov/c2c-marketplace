import { redirect } from "next/navigation";

// My page (Figma M24) is the same screen as M25: profile, shortcuts and "My listings".
// It lives at /me/listings; the "Me" tab points here, so forward.
export default function MyPage() {
  redirect("/me/listings");
}
