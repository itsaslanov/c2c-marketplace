// Avatar object keys are scoped to the user, like listing photos: avatars/<userId>/<uuid>.<ext>
export function avatarKeyPrefix(userId: string) {
  return `avatars/${userId}/`;
}

export function ownsAvatarKey(userId: string, key: unknown): key is string {
  return typeof key === "string" && key.startsWith(avatarKeyPrefix(userId)) && !key.includes("..") && key.length < 200;
}
