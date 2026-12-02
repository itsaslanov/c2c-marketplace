"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/config/site";
import { PROFILE_COPY as T, PROFILE_LIMITS } from "@/constants/profile";
import { completeOnboarding, type OnboardingState } from "@/lib/profile/actions";
import { AreaSelects } from "./AreaSelects";
import { AvatarPicker } from "./AvatarPicker";
import { LegalLinks } from "@/components/legal/LegalLinks";

// Figma M16 / D15 · Finish profile. Column gap 20: heading (H1 + Body/M muted) · photo (80, optional) ·
// Display name · Your area · agree checkbox (Body/S) · "Create account" (Primary L).
export function OnboardingForm({ next, initialName }: { next: string; initialName: string }) {
  const [state, action, pending] = useActionState<OnboardingState, FormData>(completeOnboarding, {});
  const v = state.values ?? {};
  // Controlled outside the keyed form so they survive a failed submit.
  const [avatarKey, setAvatarKey] = useState("");
  const [avatarBusy, setAvatarBusy] = useState(false); // photo still uploading: wait before submitting
  const [city, setCity] = useState(v.city ?? "");
  const [district, setDistrict] = useState(v.district ?? "");

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="type-h1 text-ink-strong">{T.finishTitle}</h1>
        <p className="type-body-m text-muted">{T.finishIntro(siteConfig.name)}</p>
      </div>

      <AvatarPicker size={80} emptyIcon="camera" title={avatarKey ? T.changePhoto : T.addPhoto} hint={T.photoHint} onUploaded={setAvatarKey} onBusyChange={setAvatarBusy} />
      {state.errors?.avatar && <p className="type-body-s -mt-3 text-danger">{state.errors.avatar}</p>}

      <form key={JSON.stringify(v)} action={action} noValidate className="flex flex-col gap-5">
        <input type="hidden" name="next" value={next} />
        <input type="hidden" name="avatarKey" value={avatarKey} />

        <Input
          label={T.displayName}
          name="name"
          autoComplete="nickname"
          maxLength={PROFILE_LIMITS.nameMax}
          defaultValue={v.name ?? initialName}
          placeholder={T.namePlaceholder}
          error={state.errors?.name}
        />

        <fieldset className="flex flex-col gap-3">
          <legend className="type-label-s mb-2 text-ink-strong">{T.area}</legend>
          <AreaSelects
            names
            city={city}
            district={district}
            onChange={(c, d) => {
              setCity(c);
              setDistrict(d);
            }}
            errors={state.errors}
          />
        </fieldset>

        <div className="flex flex-col gap-1">
          <Checkbox name="agree" label={
              <span className="type-body-s">
                <LegalLinks text={T.agree} />
              </span>
            } defaultChecked={v.agree === "on"} />
          {state.errors?.agree && <p className="type-body-s text-danger">{state.errors.agree}</p>}
        </div>

        <Button type="submit" fullWidth disabled={pending || avatarBusy}>
          {pending ? T.creating : avatarBusy ? T.photoUploading : T.createAccount}
        </Button>
      </form>
    </>
  );
}
