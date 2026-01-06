"use client";

import { useSignIn } from "@clerk/nextjs";
import { useEffect } from "react";

interface Props {
  ticket: string;
  status: string;
}

export function AcceptInvitationHandler({ ticket, status }: Props) {
  const { signIn, setActive } = useSignIn();

  useEffect(() => {
    if (!signIn || !ticket || status !== "sign_in") {
      return;
    }

    const acceptInvitation = async () => {
      try {
        const signInAttempt = await signIn.create({
          strategy: "ticket",
          ticket: ticket,
        });

        if (signInAttempt.status === "complete") {
          await setActive({ session: signInAttempt.createdSessionId });
        }
      } catch (err) {
        console.error(err);
      }
    };

    acceptInvitation();
  }, [signIn, ticket, status, setActive]);

  return <div>Loading...</div>;
}
