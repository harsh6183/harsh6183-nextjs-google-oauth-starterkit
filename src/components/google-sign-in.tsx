"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Google } from "@/components/ui/google";

const GoogleSignIn = () => {
  const handleGoogleSignIn = async () => {
    await signIn("google", {
    });
  };

  return (
    <Button
      type="button"
      className="w-full"
      variant="outline"
      onClick={handleGoogleSignIn}
    >
      <Google />
      Continue with Google
    </Button>
  );
};

export { GoogleSignIn };
