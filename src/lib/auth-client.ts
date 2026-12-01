import { emailOTPClient, inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import type { auth } from "@/lib/auth";

export const authClient = createAuthClient({
  // inferAdditionalFields: makes session.user.role / .status typed on the client.
  plugins: [emailOTPClient(), inferAdditionalFields<typeof auth>()],
});
