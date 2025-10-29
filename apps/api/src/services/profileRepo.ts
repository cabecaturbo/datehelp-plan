import { getPrisma } from "./prismaClient";
import type { z } from "zod";
import { profileSchema } from "../../../../packages/shared/src/validation/schemas";

export type Profile = z.infer<typeof profileSchema>;

const profiles = new Map<string, Profile>();

export async function upsertProfile(input: Profile): Promise<Profile> {
	const prisma = getPrisma();
	if (prisma) {
		await prisma.user.upsert({
			where: { id: input.userId },
			update: {},
			create: { id: input.userId, email: `${input.userId}@placeholder.local` },
		});
		const updated = await prisma.profile.upsert({
			where: { userId: input.userId },
			update: {
				displayName: input.displayName,
				interests: input.interests ?? [],
				budgetMin: input.budgetRange?.min ?? null,
				budgetMax: input.budgetRange?.max ?? null,
				location: input.location ?? null,
			},
			create: {
				userId: input.userId,
				displayName: input.displayName,
				interests: input.interests ?? [],
				budgetMin: input.budgetRange?.min ?? null,
				budgetMax: input.budgetRange?.max ?? null,
				location: input.location ?? null,
			},
		});
		return fromDb(updated);
	}
	profiles.set(input.userId, input);
	return input;
}

export async function getProfile(userId: string): Promise<Profile | null> {
	const prisma = getPrisma();
	if (prisma) {
		const p = await prisma.profile.findUnique({ where: { userId } });
		return p ? fromDb(p) : null;
	}
	return profiles.get(userId) ?? null;
}

function fromDb(p: any): Profile {
	return {
		userId: p.userId,
		displayName: p.displayName,
		interests: p.interests ?? [],
		budgetRange: p.budgetMin != null && p.budgetMax != null ? { min: p.budgetMin, max: p.budgetMax } : undefined,
		location: p.location ?? undefined,
	};
}
