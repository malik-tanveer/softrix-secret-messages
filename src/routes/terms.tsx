import { createFileRoute, Link } from "@tanstack/react-router";
import { DeveloperContact } from "@/components/softrix/DeveloperProfile";
import { InformationPage, LegalSection } from "@/components/softrix/InformationPage";
import { informationHead } from "@/lib/information-head";

export const Route = createFileRoute("/terms")({
  head: () =>
    informationHead(
      "Terms & Conditions",
      "Read Softrix's terms for responsible use, password-protected sharing, expiration, service limitations, and developer contact.",
      "/terms",
    ),
  component: TermsPage,
});

function TermsPage() {
  return (
    <InformationPage
      eyebrow="Using Softrix"
      title="Terms & Conditions"
      intro="Clear expectations for creating, sharing, and opening password-protected messages."
    >
      <article className="mx-auto w-full max-w-4xl space-y-8 px-5 py-12 sm:space-y-10 sm:py-16">
        <p className="inline-flex rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
          Last updated: December 8, 2026
        </p>
        <LegalSection title="1. Acceptance of these terms">
          <p>
            By using Softrix, you agree to these terms. If you do not agree, do not use the
            application. Softrix is an independent web application developed by Malik Tanveer, not a
            represented registered company. These terms apply to creating, sharing, and unlocking
            secrets.
          </p>
        </LegalSection>
        <LegalSection title="2. Appropriate use">
          <p>
            Use Softrix only for lawful communication and in a way that respects other people's
            privacy and rights. You are responsible for the text and audio you submit and for having
            permission to share it. Softrix is not an emergency service or a guaranteed archive.
          </p>
        </LegalSection>
        <LegalSection title="3. Your content and responsibilities">
          <p>
            You remain responsible for your messages, recordings, recipients, and sharing decisions.
            You retain any rights you hold in your content and permit the processing, encryption,
            storage, and delivery needed to provide the service. Do not upload confidential
            information you are not authorized to disclose or keep your only copy of important
            material here.
          </p>
        </LegalSection>
        <LegalSection title="4. Passwords and secret links">
          <p>
            Choose a strong, unique password, avoid revealing hints, and share the password
            separately from the secret link. Anyone with both may unlock the secret while it remains
            available. Someone with the link alone may see metadata and use incorrect-password
            attempts. Lost passwords cannot be recovered through the application.
          </p>
          <p>
            You are responsible for protecting links and passwords. Softrix cannot stop a recipient
            from copying text, capturing audio, taking screenshots, or sharing an unlocked message.
          </p>
        </LegalSection>
        <LegalSection title="5. Expiration and deletion limitations">
          <p>
            Expiration blocks unlocking after the chosen period; it does not guarantee removal at
            that exact time. The application attempts to clear stored content when an unlock request
            encounters expiration or when the selected failed-attempt limit is reached. Metadata may
            remain, removal can fail, and backups, infrastructure records, and recipient copies may
            persist.
          </p>
          <p>
            Successful unlocking is not single-use deletion. Secrets with no expiration can remain
            available until otherwise removed or blocked. See the{" "}
            <Link
              to="/privacy-policy"
              className="text-teal underline underline-offset-4 hover:text-foreground"
            >
              Privacy Policy
            </Link>{" "}
            for the current storage and retention behavior.
          </p>
        </LegalSection>
        <LegalSection title="6. Prohibited content and misuse">
          <p>
            Do not use Softrix for unlawful content, threats, harassment, exploitation,
            impersonation, non-consensual disclosures, malware, fraud, spam, or infringement of
            others' rights. Do not attempt to guess other people's passwords, bypass access controls
            or rate limits, disrupt the service, or probe secrets you are not authorized to access.
          </p>
          <p>
            We may restrict access or remove content where necessary to address misuse, legal
            obligations, or security issues. The application does not currently provide a public
            reporting or moderation dashboard; contact us about concerns.
          </p>
        </LegalSection>
        <LegalSection title="7. Availability and technical limitations">
          <p>
            The service is provided on an “as is” and “as available” basis, to the extent permitted
            by law. We do not promise uninterrupted availability, successful delivery, indefinite
            retention, error-free operation, or absolute security. Outages, browser limitations,
            infrastructure failures, maintenance, and changes to the application may affect access.
          </p>
          <p>
            Softrix uses server-side encryption, not end-to-end encryption. The server processes
            content and passwords during creation and unlocking. Rate limits and message settings
            may restrict access. No new account or sign-in requirement is imposed by these terms.
          </p>
        </LegalSection>
        <LegalSection title="8. Intellectual property">
          <p>
            The Softrix name, application design, and original code belong to their respective
            rights holders. These terms permit using the website, not copying its branding or
            representing it as your own. Third-party libraries and services remain subject to their
            own licenses and terms. Nothing here transfers ownership of your messages to the
            developer.
          </p>
        </LegalSection>
        <LegalSection title="9. Limitation of liability">
          <p>
            To the extent permitted by applicable law, Malik Tanveer is not liable for indirect or
            consequential loss arising from use of Softrix, including loss of access, disclosure by
            recipients, compromised links or passwords, or service interruption. Nothing in these
            terms excludes rights or liability that cannot lawfully be excluded. You are responsible
            for deciding whether this application is suitable for the information you wish to share.
          </p>
        </LegalSection>
        <LegalSection title="10. Changes and legal details">
          <p>
            These terms may change as the application develops. The date above will be updated when
            the text changes. Review the current terms before continued use.
          </p>
          <p>
            Governing law and dispute venue: not yet specified and subject to the developer's
            confirmation and legal review. No particular country, court, registered business, or
            legal status is claimed here. Applicable mandatory laws and rights remain unaffected.
          </p>
        </LegalSection>
        <LegalSection title="11. Contact">
          <DeveloperContact />
        </LegalSection>
      </article>
    </InformationPage>
  );
}
