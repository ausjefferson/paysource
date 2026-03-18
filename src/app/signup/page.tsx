import type { Metadata } from "next";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "Create Account — PaySource",
  description: "Join PaySource to write verified reviews of payments infrastructure vendors.",
};

export default function SignupPage() {
  return <SignupForm />;
}
