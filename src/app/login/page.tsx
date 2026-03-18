import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign In — PaySource",
};

export default function LoginPage() {
  return <LoginForm />;
}
