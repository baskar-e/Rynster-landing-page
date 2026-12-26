import ContactForm from "./contact-form";
import Link from "next/link";
export const metadata = {
  title: "Contact",
  description: "Questions, installation help, feedback, or inquiries about Rynster.",
  alternates: { canonical: "/contact" },
};
export default function Contact(){return <><div className="page-hero"><div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)]"><div className="eyebrow">Contact / Say hello</div><h1>What can we<br />help you with?</h1><p>Questions, installation help, ideas, or a note about Rynster. Send a message and include only details you are comfortable sharing by email.</p></div></div><div className="mt-10 mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)] contact-layout"><div><div className="section-kicker">SEND A MESSAGE</div><h2>We read every note.</h2><p>For a security vulnerability, use the private reporting instructions on our <Link href="/security">security page</Link>. Please do not include credentials or sensitive project files in this form.</p></div><ContactForm/></div></>}
