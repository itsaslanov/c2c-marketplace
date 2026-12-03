// Profile, onboarding (M16 / D15) and account settings (M18 / D17).

export const PROFILE_LIMITS = {
  nameMin: 2,
  nameMax: 30,
  avatarMaxPx: 512,
  avatarMaxBytes: 300 * 1024,
} as const;

export const PROFILE_COPY = {
  // Onboarding
  finishTitle: "Finish your profile",
  finishIntro: (name: string) => `This is how other people see you on ${name}.`,
  addPhoto: "Add a photo",
  changePhoto: "Change photo",
  photoHint: "Optional · JPG or PNG",
  photoUploading: "Uploading…",
  photoFailed: "Couldn't upload this photo. Try another one.",
  displayName: "Display name",
  namePlaceholder: "The name people know you by",
  area: "Your area",
  city: "City or province",
  district: "District",
  choose: "Choose…",
  agree: "I agree to the Terms of Service and Privacy Policy.",
  createAccount: "Create account",
  creating: "Creating…",
  // Settings
  settingsTitle: "Account",
  profileAndAccount: "Profile & account",
  settingsSidebar: ["Profile & account", "Notifications", "Blocked users", "Safety tips"],
  back: "Back",
  sectionProfile: "Profile",
  sectionAccount: "Account",
  sectionPreferences: "Preferences",
  edit: "Edit",
  email: "Email",
  verified: "Verified",
  verification: "Verification",
  kakaoLinked: "Linked with Kakao",
  // Figma: "Your phone number stays with Kakao. To change …" (cut off). We never receive the phone number.
  kakaoLinkedHint: "Your phone number and friends list stay with Kakao.",
  kakaoNotLinked: "Not linked",
  kakaoNotLinkedHint: "Link Kakao to sell and get a Verified badge.",
  linkKakao: "Link Kakao",
  // Logged-in devices (no Figma frame; built from SettingsRow + Button).
  sectionDevices: "Logged-in devices",
  devicesIntro: "Places where your account is logged in right now. Don't recognise one? Log it out.",
  thisDevice: "This device",
  activeNow: "Active now",
  lastActive: (ago: string) => (ago === "now" ? "Active now" : `Last active ${ago} ago`),
  signedIn: (day: string) => `Logged in ${day}`,
  logOutDevice: "Log out",
  logOutOthers: "Log out all other devices",
  noOtherDevices: "You're not logged in anywhere else.",
  language: "Language",
  english: "English",
  moreSoon: "More coming soon",
  logOut: "Log out",
  editNameTitle: "Edit display name",
  // Figma text is cut off after "You can chang…"; ending assumed.
  editNameHint: "Use the name people know you by. You can change it any time.",
  editAreaTitle: "Edit your area",
  save: "Save",
  saving: "Saving…",
  noArea: "Not set",
  errors: {
    nameShort: `Use at least 2 characters.`,
    nameLong: `Keep it under 30 characters.`,
    city: "Choose a city or province.",
    district: "Choose a district.",
    agree: "Please accept the Terms and Privacy Policy to continue.",
    avatar: "The photo didn't finish uploading. Try again.",
  },
} as const;

// Seller profile page (/users/[id], Figma M13 / D12).
export const SELLER_PROFILE_COPY = {
  title: "Profile",
  back: "Back",
  notFoundTitle: "Profile not found",
  metaDescription: (name: string, site: string) => `${name}'s listings and reviews on ${site}.`,
  memberSince: (year: number) => `Member since ${year}`,
  verifiedMember: "Verified member",
  verifiedLabel: "Kakao verified",
  sales: (n: number) => (n === 1 ? "1 sale" : `${n} sales`),
  listingsOf: (firstName: string) => `${firstName}'s listings`,
  tabListings: "Listings",
  tabReviews: "Reviews",
  noListings: "No listings right now.",
  noReviews: "No reviews yet. Reviews appear after a completed sale.",
  editProfile: "Edit profile",
} as const;

// Delete account (settings → "Delete account"), 30-day grace period.
export const ACCOUNT_DELETION = {
  graceDays: 30,
  confirmWord: "DELETE",
} as const;

export const DELETE_COPY = {
  button: "Delete account",
  title: "Delete your account?",
  explain: (days: number) =>
    `You'll be logged out everywhere and your listings will be hidden. After ${days} days your name, email, photos and listings are permanently deleted. Log in again before then to restore everything.`,
  typeToConfirm: (word: string) => `Type ${word} to confirm`,
  confirm: "Delete my account",
  deleting: "Deleting…",
  cancel: "Cancel",
  wrongWord: (word: string) => `Type ${word} exactly to confirm.`,
  // /account/deleted
  doneTitle: "Your account is scheduled for deletion",
  doneText: (days: number) => `It will be permanently deleted in ${days} days. Changed your mind? Log in again before then to restore it.`,
  home: "Go to home",
  // /account/restore
  restoreTitle: "Restore your account?",
  restoreText: (date: string) => `Your account is scheduled for deletion on ${date}. Restore it to keep your profile and listings.`,
  restore: "Restore my account",
  restoring: "Restoring…",
  logOut: "Log out",
} as const;
