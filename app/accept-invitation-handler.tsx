"use client";

import { useSignIn, useUser, useOrganizationList } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  ticket: string;
  status: string;
}

export function AcceptInvitationHandler({ ticket, status }: Props) {
  const { signIn, setActive } = useSignIn();
  const { user, isLoaded: isUserLoaded } = useUser();
  const { isLoaded: isOrgListLoaded, userInvitations } = useOrganizationList({
    userInvitations: {
      infinite: true,
    },
  });
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!ticket || isProcessing) {
      return;
    }

    const acceptInvitation = async () => {
      setIsProcessing(true);
      try {
        // If user is already signed in, find and accept the invitation
        if (user && isUserLoaded) {
          // Wait for invitations to load
          if (!isOrgListLoaded) {
            setIsProcessing(false);
            return;
          }

          // Find the invitation matching the ticket
          // The ticket might match the invitation ID or be embedded in metadata
          const invitation = userInvitations.data?.find((inv) => {
            // Try to match by various possible identifiers
            return (
              inv.id === ticket ||
              inv.publicMetadata?.ticket === ticket
            );
          });

          if (invitation) {
            await invitation.accept();
            router.push('/');
            return;
          }

          // If no matching invitation found, the ticket might already be processed
          // or it's a new invitation that needs to be fetched from server
          console.warn('Invitation not found in user invitations list');
          router.push('/');
          return;
        }

        // If user is not signed in, use the sign-in flow with the ticket
        if (signIn && status === "sign_in") {
          const signInAttempt = await signIn.create({
            strategy: "ticket",
            ticket: ticket,
          });

          if (signInAttempt.status === "complete") {
            await setActive({ session: signInAttempt.createdSessionId });
            router.push('/');
          }
        }
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : 'Failed to accept invitation');
      } finally {
        setIsProcessing(false);
      }
    };

    acceptInvitation();
  }, [signIn, ticket, status, setActive, user, isUserLoaded, isOrgListLoaded, userInvitations, router, isProcessing]);

  if (error) {
    return (
      <div>
        <h2>Error accepting invitation</h2>
        <p>{error}</p>
        <button onClick={() => router.push('/')}>Go to home</button>
      </div>
    );
  }

  return <div>Processing invitation...</div>;
}
