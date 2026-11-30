import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import PageMeta from "../components/layout/PageMeta";
import { contact } from "../config/contact";
import "../styles/contact-footer.css";
import "../styles/internal-pages.css";
import "../styles/contact-functional.css";

const enquiryTypes = ["General enquiry", "Programs", "Participation", "Serve", "Partnership"] as const;

export default function ContactPage() {
  const whatsappNumber = contact.whatsapp.replace(/[^\d]/g, "");
  const whatsappConfigured = whatsappNumber.length >= 10;
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const requestedTopic = params.get("topic") ?? "";
  const initialType = enquiryTypes.find((item) => item.toLowerCase() === requestedTopic.toLowerCase()) ?? "General enquiry";
  const [name,setName]=useState(""); const [email,setEmail]=useState("");
  const [type,setType]=useState<(typeof enquiryTypes)[number]>(initialType);
  const [message,setMessage]=useState(""); const [notice,setNotice]=useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setNotice("");
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice("Please complete your name, email and message."); return;
    }
    const subject=encodeURIComponent(`BTP website enquiry — ${type}`);
    const body=encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\nEnquiry: ${type}\n\n${message.trim()}`);
    window.location.href=`mailto:${contact.email}?subject=${subject}&body=${body}`;
    setNotice("Your email app should open with the message prepared for BTP.");
  }

  return <main className="contact-page">
    <PageMeta title="Contact" description="Connect with Behind The Pulpit Ministry." />
    <header className="contact-hero"><p className="eyebrow">Contact / BTP</p><h1>START WITH<br />A CONVERSATION.</h1><p>Connect with Behind The Pulpit Ministry about programs, participation, service, support, partnership or general ministry enquiries.</p></header>
    <section className="contact-options" aria-label="Contact options">
      <a href={`mailto:${contact.email}`}><Mail size={20}/><span>EMAIL</span><strong>{contact.email}</strong><ArrowUpRight size={18}/></a>
      <a href={`tel:${contact.phone.replace(/\s/g,"")}`}><Phone size={20}/><span>PHONE</span><strong>{contact.phone}</strong><ArrowUpRight size={18}/></a>
      {whatsappConfigured ? <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><MessageCircle size={20}/><span>WHATSAPP</span><strong>Start a chat</strong><ArrowUpRight size={18}/></a> : <div className="contact-option-disabled"><MessageCircle size={20}/><span>WHATSAPP</span><strong>Number to be added</strong></div>}
      <div><MapPin size={20}/><span>LOCATION</span><strong>{contact.location}</strong></div>
    </section>
    <section className="contact-functional" aria-labelledby="contact-form-title">
      <div className="contact-functional-copy"><p>DIRECT ENQUIRY / BTP</p><h2 id="contact-form-title">TELL US WHAT<br /><em>YOU'RE REACHING OUT ABOUT.</em></h2><p>This form prepares an email to BTP using your device's email application. No message or personal information is stored by the BTP website.</p></div>
      <form className="contact-functional-form" onSubmit={handleSubmit}>
        <label><span>YOUR NAME</span><input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required /></label>
        <label><span>YOUR EMAIL</span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required /></label>
        <label><span>ENQUIRY TYPE</span><select value={type} onChange={e=>setType(e.target.value as (typeof enquiryTypes)[number])}>{enquiryTypes.map(item=><option key={item}>{item}</option>)}</select></label>
        <label className="contact-message-field"><span>MESSAGE</span><textarea rows={7} value={message} onChange={e=>setMessage(e.target.value)} required /></label>
        <button type="submit">PREPARE EMAIL <ArrowUpRight size={18}/></button>
        {notice && <p className="contact-form-notice" role="status">{notice}</p>}
      </form>
    </section>
    <section className="contact-note"><span>BEHIND THE PULPIT</span><h2>UGANDA.<br />AFRICA.<br /><em>THE WORLD.</em></h2></section>
  </main>;
}
