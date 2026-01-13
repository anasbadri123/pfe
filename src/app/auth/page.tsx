"use client";

import { Authentication } from "@/components/Authentication";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();

  const handleAuthenticated = (role: 'admin' | 'client') => {
    // Store role in localStorage or context
    if (typeof window !== 'undefined') {
      localStorage.setItem('userRole', role);
    }
    // Redirect to dashboard
    router.push('/dashboard');
  };

  return <Authentication onAuthenticated={handleAuthenticated} />;
}
