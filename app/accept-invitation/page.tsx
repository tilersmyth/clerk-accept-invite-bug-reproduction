import { AcceptInvitationHandler } from "../accept-invitation-handler";

interface Props {
  searchParams: Promise<{ __clerk_ticket: string; __clerk_status: string }>;
}

export default async function AcceptOrganizationInvitationPage({
  searchParams,
}: Props) {
  const sParams = await searchParams;

  return (
    <AcceptInvitationHandler
      ticket={sParams.__clerk_ticket}
      status={sParams.__clerk_status}
    />
  );
}
