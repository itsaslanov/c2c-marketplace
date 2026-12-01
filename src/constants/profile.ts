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
  memberSince: (year: number) => `Member since ${year}`,
  sales: (n: number) => (n === 1 ? "1 sale" : `${n} sales`),
  listingsOf: (firstName: string) => `${firstName}'s listings`,
  tabListings: "Listings",
  tabReviews: "Reviews",
  noListings: "No listings right now.",
  noReviews: "No reviews yet. Reviews appear after a completed sale.",
  editProfile: "Edit profile",
} as const;
