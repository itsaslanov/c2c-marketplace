import { prisma } from "@/lib/prisma";
import { kakaoRequiredToSell } from "@/lib/social-providers";

// "Kakao verified" = the user has a linked Kakao account (Better Auth Account row, providerId "kakao").
// One Kakao account can belong to only one user (unique providerId + accountId), so it means one account per person.

export async function isKakaoVerified(userId: string) {
  return (await prisma.account.count({ where: { userId, providerId: "kakao" } })) > 0;
}

/** May this user post a listing? Needs Kakao linked, but only once Kakao login is set up on this deployment. */
export async function canSell(userId: string) {
  return !kakaoRequiredToSell() || (await isKakaoVerified(userId));
}
