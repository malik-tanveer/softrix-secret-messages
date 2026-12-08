import { createFileRoute, Link } from "@tanstack/react-router";
import { AudioLines, Clock, KeyRound, Link2, QrCode, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeveloperProfile } from "@/components/softrix/DeveloperProfile";
import { InformationPage } from "@/components/softrix/InformationPage";
import { informationHead } from "@/lib/information-head";

export const Route = createFileRoute("/about")({
  head: () => informationHead("About", "Discover Softrix, a password-protected text and voice messaging application developed by Malik Tanveer.", "/about"),
  component: AboutPage,
});

const features = [
  { icon: KeyRound, title: "Password protection", body: "Choose a password and an optional hint for your receiver." },
  { icon: AudioLines, title: "Text & voice", body: "Write in your own language, record your voice, or upload audio." },
  { icon: ShieldCheck, title: "Encrypted storage", body: "Text and audio are encrypted on the server before storage." },
  { icon: Link2, title: "Private links", body: "Each secret gets a randomly generated link. No account is required." },
  { icon: QrCode, title: "QR sharing", body: "Share a scannable QR code or download it as an image." },
  { icon: Clock, title: "Access controls", body: "Choose an expiration period and a limit on incorrect passwords." },
];

function AboutPage() {
  return (
    <InformationPage eyebrow="About Softrix" title="Your Message. Your Secret." intro="A simpler way to share private words and voice messages with the person you choose.">
      <div className="mx-auto max-w-4xl space-y-14 px-5 py-14 sm:py-20">
        <section className="grid gap-5 sm:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-semibold">A space for private communication</h2>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>Softrix is a secret messaging website created by Malik Tanveer. It brings password-protected text and voice sharing into one straightforward experience, without asking you to create an account.</p>
            <p>The application was developed around a simple idea: sharing a message should not mean leaving its content openly readable in a link. Password protection gives you another layer of control over who can open it.</p>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">From you to someone you trust</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Write a text message, record your voice, or upload an audio file. Choose a password, expiration, and attempt limit. Softrix creates a private link and QR code; your receiver opens the link and enters the password to reveal the message or play the audio. Share the password separately from the link.</p>
          <Button asChild variant="link" className="mt-3 px-0"><Link to="/how-it-works">How It Works <ArrowRight /></Link></Button>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Thoughtful tools for your secrets</h2>
          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, body }) => <div key={title} className="flex gap-4"><Icon className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" /><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></div></div>)}
          </div>
        </section>
        <section className="border-t border-border pt-10">
          <h2 className="text-2xl font-semibold">Privacy, with realistic expectations</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Softrix uses server-side encryption, not end-to-end encryption. The server processes content and passwords during creation and unlocking. Anyone with both the link and password may open a secret while it remains available, and a receiver can copy or record it. No website can guarantee absolute security or complete anonymity.</p>
          <p className="mt-4 leading-7 text-muted-foreground">Choose a strong, unique password, avoid revealing hints, and share only with people you trust. Read our <Link to="/privacy-policy" className="text-teal underline underline-offset-4 hover:text-foreground">Privacy Policy</Link> and <Link to="/terms" className="text-teal underline underline-offset-4 hover:text-foreground">Terms &amp; Conditions</Link> for details.</p>
        </section>
      </div>
      <DeveloperProfile />
    </InformationPage>
  );
}