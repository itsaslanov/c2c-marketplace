// Photo object keys are scoped to the uploader: listings/<userId>/<uuid>.<ext>
// so the server can check that a submitted key really belongs to the user.
export function photoKeyPrefix(userId: string) {
  return `listings/${userId}/`;
}

export function ownsPhotoKey(userId: string, key: unknown): key is string {
  return typeof key === "string" && key.startsWith(photoKeyPrefix(userId)) && !key.includes("..") && key.length < 200;
}
