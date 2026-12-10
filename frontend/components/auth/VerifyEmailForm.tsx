"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { PixelButton } from "@/components/pixel";
import { friendlyError } from "@/lib/api";
import { verifyEmail } from "@/lib/auth";
import { FormError, FormNotice } from "./FormError";

type State = { status: "working" } | { status: "done" } | { status: "failed"; message: string };

/**
 * The page the emailed link opens. It confirms the address on arrival (the
 * token is single-use, so it runs once per token even though React strict mode
 * mounts effects twice in development), then points at sign-in.
 */
export function VerifyEmailForm() {
  const token = useSearchParams().get("token");
  const [state, setState] = useState<State>(token ? { status: "working" } : { status: "failed", message: "" });
  const startedToken = useRef<string | null>(null);

  useEffect(() => {
    if (!token) {
      startedToken.current = null;
      setState({ status: "failed", message: "" });
      return;
    }

    // Remember the token rather than a boolean: a newly supplied token must
    // trigger a fresh verification, while Strict Mode's repeated effect does not.
    if (startedToken.current === token) return;
    startedToken.current = token;
    setState({ status: "working" });

    verifyEmail(token)
      .then(() => {
        if (startedToken.current === token) setState({ status: "done" });
      })
      .catch((err) => {
        if (startedToken.current === token) {
          setState({ status: "failed", message: friendlyError(err) });
        }
      });
  }, [token]);

  if (state.status === "working") {
    return <p className="font-sans text-sm">Confirming your email…</p>;
  }

  if (state.status === "done") {
    return (
      <div className="flex flex-col gap-5">
        <FormNotice>Your email is confirmed.</FormNotice>
        <PixelButton href="/signin?verified=1" size="lg" className="w-full">
          Sign in
        </PixelButton>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <FormError
        message={
          state.message ||
          "This confirmation link is incomplete. Open the link from your email again, or sign in to get a new one."
        }
      />
      <PixelButton href="/signin" size="lg" className="w-full">
        Go to sign in
      </PixelButton>
      <p className="font-sans text-sm text-muted-onPaper">
        On the sign-in page, enter your email and password and choose “Send the confirmation link again”.
      </p>
    </div>
  );
}
