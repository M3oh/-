import { AuthCard } from "@/components/auth/auth-card";

export default function LoginPage() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <AuthCard mode="login" />
    </section>
  );
}
