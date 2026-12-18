import Link from "next/link";

// Shown under every send button: the forms store nothing, they only open WhatsApp or email.
export default function PrivacyNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-center text-xs text-ink/50 ${className}`}>
      By sending, you agree to our{" "}
      <Link href="/privacy" className="underline underline-offset-2 hover:text-navy">
        privacy policy
      </Link>{" "}
      and{" "}
      <Link href="/terms" className="underline underline-offset-2 hover:text-navy">
        terms
      </Link>
      .
    </p>
  );
}
