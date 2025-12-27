"use client";

import { Button } from "@/components/ui/button";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "@/components/ui/revola";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Spinner } from "./ui/spinner";
import { GoogleIcon } from "./google-icon";

export function SignInForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { data: session, error } = authClient.useSession();
  const router = useRouter();

  const signInWithGoogle = async () => {
    try {
      setIsLoading(true);
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });
    } catch (error) {
      const err = error as Error;
      console.error("Sign in error:", err.message);
      toast.error(err.message || "Unable to sign in. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (error) {
    toast.error(error.message || "Login failed. Please try again.");
  }

  if (session) {
    return (
      <Button onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
    );
  }

  return (
    <ResponsiveDialog>
      <ResponsiveDialogTrigger asChild>
        <Button>Sign In</Button>
      </ResponsiveDialogTrigger>
      <ResponsiveDialogContent className="sm:max-w-sm">
        <div className="space-y-4 overflow-y-auto">
          <ResponsiveDialogHeader className="sm:text-center">
            <ResponsiveDialogTitle>Sign In</ResponsiveDialogTitle>
            <ResponsiveDialogDescription>
              to continue to platform
            </ResponsiveDialogDescription>
          </ResponsiveDialogHeader>

          <Button
            variant="outline"
            className="w-full"
            type="button"
            onClick={signInWithGoogle}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Spinner />
                Signing in...
              </>
            ) : (
              <>
                <GoogleIcon />
                Continue with Google
              </>
            )}
          </Button>

          <p className="text-muted-foreground text-center text-xs">
            By signing up you agree to our{" "}
            <a className="underline hover:no-underline" href="#">
              Terms
            </a>
            .
          </p>
        </div>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
}
