import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { getSite } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How International Medical Center collects, uses and protects the personal information you share through this website.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const site = await getSite();
  const sections: [string, React.ReactNode][] = [
    [
      "What we collect",
      <>When you request an appointment or send us a message we collect the details you enter: your name, phone number, email address (optional), the clinic, doctor and time you choose, and any notes you add. We also use cookies and similar tools from Google (Tag Manager and Analytics) to understand how the website is used.</>,
    ],
    ["How we use it", <>We use your details only to arrange and confirm your appointment, reply to your message, and improve our services and website. We do not sell your information.</>],
    [
      "Who can see it",
      <>Requests are stored securely and are visible only to authorised International Medical Center staff. We use trusted service providers to host the website and database and to send confirmation emails; they process data on our behalf.</>,
    ],
    ["How long we keep it", <>We keep appointment requests and messages for as long as needed to provide care and meet legal obligations, then delete them.</>],
    [
      "Your choices",
      <>You can ask us to access, correct or delete the information you submitted through this website. You can also block or delete cookies in your browser settings.</>,
    ],
    [
      "Medical information",
      <>Please don’t send detailed medical information through website forms. Your doctor will discuss your health with you in person. In an emergency, call 112 or go to the nearest emergency department.</>,
    ],
    [
      "Contact",
      <>
        For any privacy question, call us on <a href={site.phoneHref} className="font-semibold underline underline-offset-4">{site.phone}</a>
        {site.email ? (
          <>
            {" "}or email <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">{site.email}</a>
          </>
        ) : null}
        .
      </>,
    ],
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Privacy", href: "/privacy" }]} title="Privacy notice" text="How we handle the information you share with us through this website." />
      <section className="container-x pb-24">
        <div className="max-w-3xl space-y-10">
          {sections.map(([h, body]) => (
            <div key={h}>
              <h2 className="text-xl font-semibold">{h}</h2>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-navy-800/85">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
