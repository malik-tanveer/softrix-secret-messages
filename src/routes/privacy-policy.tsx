import { createFileRoute } from "@tanstack/react-router";
import { DeveloperContact } from "@/components/softrix/DeveloperProfile";
import { InformationPage, LegalSection } from "@/components/softrix/InformationPage";
import { informationHead } from "@/lib/information-head";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    informationHead(
      "Privacy Policy",
      "How Softrix handles secret messages, voice recordings, passwords, storage, analytics, and privacy requests.",
      "/privacy-policy",
    ),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <InformationPage
      eyebrow="Your privacy"
      title="Privacy Policy"
      intro="How your information is handled when you create, share, and unlock a Softrix secret."
    >
      <article className="mx-auto w-full max-w-4xl space-y-8 px-5 py-12 sm:space-y-10 sm:py-16">
        <p className="inline-flex rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
          Last updated: December 8, 2026
        </p>
        <LegalSection title="1. Information you provide">
          <p>
            Softrix is an independent application developed by Malik Tanveer. Creating and unlocking
            secrets does not require an account, name, or email address. When you create a secret,
            the server receives your message or audio, chosen password, optional password hint,
            expiration setting, and attempt limit. When you unlock it, the server receives the
            secret identifier and the password you enter.
          </p>
          <p>
            We store a secret identifier, message type, encrypted content or encrypted audio-file
            reference, encryption metadata, a derived password verifier, any hint, creation and
            expiration timestamps, failed-attempt counts, and availability status. A hint and
            availability details can be shown to someone with the secret link without a password. If
            you email us, your address and the information you include are received by the contact
            email service.
          </p>
        </LegalSection>
        <LegalSection title="2. Text messages and voice recordings">
          <p>
            Text is stored in encrypted form in the database. Voice recordings and uploaded audio
            are encrypted and stored in private server-side file storage. Recording requires browser
            microphone permission. Audio previews and unlocked playback use temporary browser
            objects; submitting a voice secret sends its audio to the server.
          </p>
          <p>
            Do not upload someone else's voice or personal information without appropriate
            permission. A recipient can copy text, download or capture audio, or retain screenshots
            independently of Softrix.
          </p>
        </LegalSection>
        <LegalSection title="3. Passwords and encryption">
          <p>
            Softrix uses AES-256-GCM for server-side content encryption. Password-derived material
            and a server-held key are used to protect the content. A derived verifier and salts are
            stored, rather than your plaintext password.
          </p>
          <p>
            This is not end-to-end encryption. Content and passwords are processed by the server
            during creation and unlocking, and decrypted content is returned to the recipient after
            a successful password check. Encryption at rest does not eliminate all operational,
            device, network, or server risks. There is no password recovery feature.
          </p>
        </LegalSection>
        <LegalSection title="4. Secret links, QR codes, and sharing">
          <p>
            Each secret has a randomly generated identifier. QR codes are generated in your browser
            and contain the same receiver link; generating a QR code does not send it to an external
            QR service. A secret link is not a substitute for a password. Anyone with the link may
            view available metadata and try to unlock it.
          </p>
          <p>
            Sharing through your browser, email, or another platform exposes the link to that
            service under its own policies. Send passwords separately. Secret identifiers in page
            addresses may appear in browser history, hosting records, and page-visit analytics;
            treat links as sensitive.
          </p>
        </LegalSection>
        <LegalSection title="5. Expiration and attempt limits">
          <p>
            You can select no expiration, 1 hour, 24 hours, 7 days, or 30 days. An expired secret
            cannot be unlocked. You can choose unlimited incorrect-password attempts or a limit of
            3, 5, or 10. Successful unlocking does not delete a secret or make it single-use.
          </p>
          <p>
            When an unlock request encounters an expired secret, the application attempts to remove
            its stored content and marks the record as destroyed. It also attempts this when the
            selected incorrect-password limit is reached. Checking link metadata alone does not
            trigger expired-content removal.
          </p>
        </LegalSection>
        <LegalSection title="6. Storage, deletion, and retention">
          <p>
            Expired content may remain encrypted in storage until an unlock request triggers
            removal. There is no scheduled purge in the reviewed application code. Content clearing
            leaves the database record and metadata, including salts, verifier, timestamps, and
            status; it does not erase every record associated with a secret. Secrets with no
            expiration may remain stored indefinitely unless removed.
          </p>
          <p>
            Storage removal may fail or be delayed. We cannot guarantee immediate or complete
            deletion from backups, infrastructure logs, third-party systems, or recipients' copies.
            Provider backup and operational-log retention periods have not been confirmed. Contact
            us about deletion requests without sending the password or message content; we may need
            information to assess the request.
          </p>
        </LegalSection>
        <LegalSection title="7. Hosting, abuse prevention, and other services">
          <p>
            The website operator chooses the hosting provider. Supabase provides the database and
            private audio storage configured for this application. These services process requests,
            encrypted records, and technical information needed to operate the application. The
            server reads request IP information and derives a keyed hash for abuse prevention; the
            application's rate-limit table stores that derived identifier, action, time window, and
            request count, not the raw IP address.
          </p>
          <p>
            Current per-visitor limits are 10 secret creations and 20 unlock requests per hour.
            Older rate-limit rows are removed opportunistically; this does not guarantee a fixed
            deletion time. Hosting and infrastructure services may independently process IP
            addresses and operational logs.
          </p>
          <p>
            Google Fonts receives requests for the site's typography, which may include your IP
            address and browser request information. External developer links take you to GitHub,
            LinkedIn, or the portfolio hosting service, whose policies apply when you visit them.
            Contact emails are received through Gmail. There are no advertising pixels or embedded
            social feeds in the reviewed application.
          </p>
        </LegalSection>
        <LegalSection title="8. Visitor analytics and cookies">
          <p>
            The application code does not include a visitor analytics or advertising integration.
            The website operator may add analytics when configuring hosting; any such service and
            its data practices should be described here before it is enabled.
          </p>
          <p>
            Cookies and operational logs may be set or collected by the hosting or backend providers
            selected by the website operator. Their exact use and retention depend on the deployed
            configuration and provider policies.
          </p>
        </LegalSection>
        <LegalSection title="9. Security limitations and your responsibilities">
          <p>
            No service can guarantee absolute security or anonymity. Use a strong, unique password,
            avoid revealing password hints, protect your devices, and share only with trusted
            recipients. Anyone who obtains both your link and password may read the secret while it
            is available. Do not use Softrix as the only copy of important information or to
            transmit information whose disclosure could cause serious harm.
          </p>
        </LegalSection>
        <LegalSection title="10. Children's privacy">
          <p>
            Softrix is not intended for children. We do not knowingly seek children's personal
            information. If you believe a child has submitted personal information, contact us so we
            can assess the concern and available removal options. Do not include the child's private
            content in the initial email.
          </p>
        </LegalSection>
        <LegalSection title="11. Policy changes and local requirements">
          <p>
            We may update this policy as the application or its services change and will revise the
            date above. Check this page for the current version. Privacy requirements and rights
            vary by location; contact us with questions or requests. This policy does not promise
            compliance with every jurisdiction.
          </p>
        </LegalSection>
        <LegalSection title="12. Contact">
          <DeveloperContact />
        </LegalSection>
      </article>
    </InformationPage>
  );
}
