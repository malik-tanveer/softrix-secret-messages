# Hushnote Secret Messages

Build a Premium Secret Messaging Website — Softrix

Create a complete, fully functional, modern SaaS-style website called Softrix.

IMPORTANT: This is a WEBSITE, not a mobile application.

Build a responsive website that works beautifully on desktop, tablet, and mobile browsers.

1. Core Concept

Softrixis a secret messaging platform that allows users to write private messages in their normal language, protect them with a password, and transform them into encrypted secret messages.

Users can share their secrets through:

- Unique shareable links
- Dynamically generated QR codes
- Copy and download options

The receiver opens the link or scans the QR code, enters the correct password, and unlocks the original message.

The platform supports TWO message types:

1. Text Messages
2. Voice Messages

2. Branding & Visual Identity

Brand name: Softrix

Tagline:
"Your Message. Your Secret."

IMPORTANT DESIGN INSTRUCTIONS:

I will upload my own custom logo.

- Use my uploaded logo throughout the website.
- Do not generate a replacement logo.
- Do not use generic emoji as the brand logo.
- Maintain the original proportions and appearance of my logo.

I will also provide my preferred theme/design reference.

Follow the uploaded theme and visual references as the primary design direction.

Do not randomly select colors or introduce an unrelated design system.

The website should have a premium SaaS appearance, similar in polish and quality to modern software products.

Use:
- Clean layouts
- Beautiful typography
- Smooth transitions
- Subtle animations
- Professional spacing
- Modern cards
- Consistent buttons
- High-quality interactive components

Avoid generic AI-generated website designs.

3. Landing Page

Create a premium landing page with:

Navbar
- Uploaded logo
- Home
- How It Works
- Features
- Create Secret button

Hero Section

Headline:

"Your Secrets Deserve a Private Space."

Description:

"Write your message, protect it with a password, and share it through a private link or QR code. Only the person with the correct password can unlock it."

CTA:
- Create a Secret
- Explore Features

Include an attractive interactive visual showing:

Write Message → Password Protection → QR Code → Unlock Message

Features Section

Create professional feature cards:

- Password Protected Messages
- Secret Text Messages
- Private Voice Messages
- QR Code Sharing
- Unique Secret Links
- Instant Message Unlocking

How It Works

Show three simple steps:

01. Create your secret.
02. Protect and share it.
03. Let your friend unlock it.

Final CTA

"Ready to share something private?"

Button: Create Your Secret

4. Create Secret Page

Create a complete message creation interface.

Route: /create

Message Type

Provide two selectable modes:

TEXT MESSAGE
- Large textarea
- Character counter
- Clear message
- Smooth typing experience

VOICE MESSAGE
- Record voice using microphone
- Upload audio files
- Recording timer
- Play/pause preview
- Delete and re-record

Password Protection

Include:
- Create password
- Confirm password
- Show/hide password
- Password strength indicator
- Optional password hint

Message Settings

Expiration:
- Never
- 1 hour
- 24 hours
- 7 days
- 30 days

Maximum attempts:
- Unlimited
- 3 attempts
- 5 attempts
- 10 attempts

Generate Button

"Generate Secret Message"

Implement real functionality, not dummy interactions.

5. Secret Sharing Page

Route: /share/:id

After generating a message:

- Generate a unique message ID.
- Generate a unique shareable URL.
- Generate a QR code containing that URL.
- Display a success animation.

Include:

Shareable Link
- Display link
- Copy link
- Native/browser sharing where supported

QR Code
- Display generated QR
- Copy QR image
- Download QR as PNG
- Share QR image

Show a clear success notification after copying.

6. Receiver Unlock Page

Route: /message/:id

When someone opens the shared URL:

Display:
- Softrixbranding
- Animated lock illustration
- Text or Voice message indicator
- Password input
- Optional password hint
- Unlock Message button

Never reveal message content before successful password verification.

Incorrect Password
- Friendly error notification
- Remaining attempts
- Subtle animation

Successful Unlock

TEXT:
- Smooth unlock animation
- Encrypted symbols transform into the original message.
- Display the original message.
- Copy message button.

VOICE:
- Reveal custom audio player.
- Play/pause
- Progress bar
- Duration
- Volume control

Expired Message

Show an elegant expired message screen when a secret is no longer available.

7. Backend & Database

Implement a real backend and database.

Use the Lovable-supported stack and integrations where appropriate.

Requirements:

- Persistent message storage
- Secure message IDs
- Password hashing
- Proper encryption for secret content
- Secure voice file storage
- Server-side password verification
- Expiration enforcement
- Maximum attempt enforcement
- Input validation
- Rate limiting

Never store passwords in plain text.

Do not expose original message content through public database queries or frontend source code.

Use a proper encryption/decryption workflow. Do not rely on visual symbol replacement as actual encryption.

8. User Experience

Make the entire website interactive.

Include:
- Smooth page transitions
- Loading states
- Toast notifications
- Form validation
- Error handling
- Empty states
- Responsive layouts
- Functional buttons
- Accessible forms

Ensure all core features actually work.

9. Website Quality

The final website should feel like a real premium SaaS product.

Prioritize:
- Professional design
- Consistent branding
- Clean code
- Reusable components
- Functional backend
- Secure message handling
- Excellent desktop and mobile browser experience

Do not build a mobile app.

Do not stop after creating the landing page.

Build the complete working website, including creation, password protection, QR generation, link sharing, and receiver unlocking.

Start building the complete Softrix website now.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e488d799-59a6-476d-9be5-e3e5a1ace8b6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
