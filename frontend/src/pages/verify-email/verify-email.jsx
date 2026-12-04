import { useEffect, useState } from "react";
import { verifyEmail } from "../../services/farmeApi";
import PageFade from "../../components/page-fade";

export default function VerifyEmail() {
  const [state, setState] = useState("loading");
  const [message, setMessage] = useState("Verifying your email address…");

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setState("error");
      setMessage("This verification link is missing its token.");
      return;
    }
    let active = true;
    verifyEmail(token)
      .then((result) => {
        if (!active) return;
        setState("success");
        setMessage(result.message || "Your email has been verified. You can now log in.");
      })
      .catch((error) => {
        if (!active) return;
        setState("error");
        setMessage(error.message || "This verification link is invalid or expired.");
      });
    return () => { active = false; };
  }, []);

  return (
    <PageFade className="min-h-screen flex items-center justify-center p-5">
      <section className="fm-card w-full max-w-lg p-8 text-center" aria-live="polite">
        <h1 className="font-display text-3xl font-bold mb-3">
          {state === "loading" ? "Verifying email" : state === "success" ? "Email verified!" : "Verification failed"}
        </h1>
        <p>{message}</p>
        {state !== "loading" && (
          <a href="/login" className="fm-btn fm-btn--primary inline-block mt-6">
            Continue to login
          </a>
        )}
      </section>
    </PageFade>
  );
}
