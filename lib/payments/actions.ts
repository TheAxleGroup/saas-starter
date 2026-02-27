'use server';

import { eq } from 'drizzle-orm';
import { db } from '@/lib/db/drizzle';
import { teams, teamMembers } from '@/lib/db/schema';
import { withTeam } from '@/lib/auth/middleware';
import { redirect } from 'next/navigation';
import { getUser } from '@/lib/db/queries';

export const checkoutAction = withTeam(async (formData, team) => {
  const planName = formData.get('planName') as string;

  if (!team) {
    redirect('/sign-up');
  }

  await db
    .update(teams)
    .set({
      planName,
      subscriptionStatus: 'active',
      updatedAt: new Date(),
    })
    .where(eq(teams.id, team.id));

  redirect('/dashboard');
});

export const cancelSubscriptionAction = withTeam(async (_, team) => {
  if (!team) {
    redirect('/sign-up');
  }

  await db
    .update(teams)
    .set({
      planName: null,
      subscriptionStatus: 'canceled',
      updatedAt: new Date(),
    })
    .where(eq(teams.id, team.id));

  redirect('/dashboard');
});
