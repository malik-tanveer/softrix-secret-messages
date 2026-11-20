import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Copy, Download, Share2 } from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/softrix/PageShell";

export const Route = createFileRoute("/share/$id")({
  head: () => ({
    meta: [
      { title: "Your secret is ready — Softrix" },
      { name: "description", content: "Share your password-protected secret by link or QR code." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Your secret is ready — Softrix" },
      { property: "og:description", content: "Share your password-protected secret by link or QR code." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SharePage,
});

function SharePage() {
  const { id } = Route.useParams();
  const [url, setUrl] = useState("");
  const [qr, setQr] = useState("");

  useEffect(() => {
    const u = `${window.location.origin}/message/${id}`;
    setUrl(u);
    QRCode.toDataURL(u, { margin: 2, width: 512, color: { dark: "#0B2E33", light: "#FFFFFF" } }).then(setQr);
  }, [id]);

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    toast.success("Link copied");
  }
  async function shareLink() {
    if (navigator.share) await navigator.share({ title: "A secret for you", url }).catch(() => {});
    else void copyLink();
  }
  async function copyQr() {
    try {
      const blob = await (await fetch(qr)).blob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      toast.success("QR code copied");
    } catch {
      toast.error("Your browser can't copy images. Try downloading instead.");
    }
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-5 py-14 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow animate-pop">
          <Check className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-4xl font-semibold text-foreground">Your secret is sealed</h1>
        <p className="mt-3 text-muted-foreground">Share the link or QR code. Send the password separately.</p>

        <div className="mt-10 rounded-[1.75rem] border border-border bg-card p-6 text-left shadow-soft">
          <p className="text-sm font-medium text-foreground">Shareable link</p>
          <div className="mt-2 break-all rounded-xl bg-muted px-4 py-3 font-mono text-sm text-foreground">{url}</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={copyLink} disabled={!url}><Copy /> Copy link</Button>
            <Button variant="outline" onClick={shareLink} disabled={!url}><Share2 /> Share</Button>
          </div>
        </div>

        <div className="mt-5 rounded-[1.75rem] border border-border bg-card p-6 shadow-soft">
          {qr && <img src={qr} alt="QR code for your secret link" className="mx-auto h-56 w-56 rounded-xl" />}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="outline" onClick={copyQr} disabled={!qr}><Copy /> Copy QR</Button>
            <Button asChild variant="outline" disabled={!qr}>
              <a href={qr} download={`softrix-${id}.png`}><Download /> Download PNG</a>
            </Button>
          </div>
        </div>

        <Button asChild variant="link" className="mt-8">
          <Link to="/create">Create another secret</Link>
        </Button>
      </div>
    </PageShell>
  );
}
