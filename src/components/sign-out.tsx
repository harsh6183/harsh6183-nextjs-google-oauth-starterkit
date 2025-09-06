"use client";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";

//Signout button component
const SignOut = () => {
  const handleSignOut = async () => {
    await signOut();
  };

  
  return (
    <div className="flex justify-center">
      <Button variant="destructive" onClick={handleSignOut}>
        Sign Out
      </Button>
    </div>
  );
};

export { SignOut };
