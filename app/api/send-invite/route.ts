import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { orgId } = await auth();

  if (!orgId) {
    throw Error("Clerk orgId not found");
  }

  const data = await request.json();

  const clerk = await clerkClient();

  await clerk.organizations.createOrganizationInvitation({
    organizationId: orgId,
    emailAddress: data.email,
    role: "org:member",
    redirectUrl: `${process.env.NEXT_PUBLIC_APP_URL}/accept-invitation`,
  });

  return new Response(
    JSON.stringify({
      message: "Data received successfully",
      receivedData: data,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}
