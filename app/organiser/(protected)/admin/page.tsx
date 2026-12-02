import { redirect } from 'next/navigation';
import { getActiveOrganiserFromRequest } from '@/lib/organiser-auth';
import OrganiserAdminPanel from '@/components/organiser/OrganiserAdminPanel';

export const dynamic = 'force-dynamic';

export default async function OrganiserAdminPage() {
  const organiser = await getActiveOrganiserFromRequest();
  if (!organiser) redirect('/organiser/login');

  // Server-side role gate: ENTRY_SCANNER can never reach the admin panel, and every
  // admin API independently re-validates the ADMIN role from Neon.
  if (organiser.role !== 'ADMIN') {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-[#6B1D2F]/40 bg-[#FDF3E7] p-5 text-sm font-body">
        <div className="mb-1 font-display text-xl uppercase text-[#6B1D2F]">Not permitted</div>
        <p className="text-[#3B121D]/80">
          Staff administration requires an ADMIN account. Contact an event administrator.
        </p>
      </div>
    );
  }

  return <OrganiserAdminPanel />;
}
