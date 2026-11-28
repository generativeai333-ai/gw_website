import { redirect } from "next/navigation";
import { APP_LOGIN_URL } from "@/data/siteData";

export default function SignInPage() {
  redirect(APP_LOGIN_URL);
}
