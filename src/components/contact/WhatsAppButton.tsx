import { MessageCircle } from "lucide-react";
import { contact } from "../../config/contact";
import "../../styles/contact-footer.css";

export default function WhatsAppButton() {
  const number = contact.whatsapp.replace(/[^\d]/g, "");
  const configured = number.length >= 10;

  if (!configured) return null;

  const message = encodeURIComponent(
    "Hello Behind The Pulpit Ministry. I would like to connect with BTP.",
  );

  return (
    <a
      className="whatsapp-button"
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Behind The Pulpit Ministry on WhatsApp"
    >
      <MessageCircle size={20} />
      <span>WhatsApp</span>
    </a>
  );
}
