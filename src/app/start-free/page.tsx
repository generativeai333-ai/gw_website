import { redirect } from "next/navigation";
import { APP_SIGNUP_URL } from "@/data/siteData";

export default function StartFreePage() {
  redirect(APP_SIGNUP_URL);
}
