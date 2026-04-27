"use client";

import { useState } from "react";
import styled from "styled-components";
import { Mail, Briefcase, MapPin, Phone, Send } from "lucide-react";
import { portfolio } from "../data";
import {
  ResultCard,
  ResultUrl,
  ResultFavicon,
  ResultTitle,
  ResultDescription,
} from "./Styles";

// ── Form styles ───────────────────────────────────────────────────────────────

const FormCard = styled.div`
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 32px;
  background: ${({ theme }) => theme.bgElevated};
`;

const FormTitle = styled.h3`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  margin-bottom: 18px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const inputBase = `
  border-radius: 6px;
  font-size: 14px;
  padding: 10px 12px;
  outline: none;
  transition: border 0.15s, box-shadow 0.15s;
  font-family: inherit;
`;

const Input = styled.input`
  ${inputBase}
  background: ${({ theme }) => theme.bgInput};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.borderInput};

  &::placeholder { color: ${({ theme }) => theme.textMuted}; }
  &:focus {
    border-color: ${({ theme }) => theme.inputFocus};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.inputFocus}33;
  }
`;

const Textarea = styled.textarea`
  ${inputBase}
  background: ${({ theme }) => theme.bgInput};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.borderInput};
  resize: vertical;
  min-height: 120px;

  &::placeholder { color: ${({ theme }) => theme.textMuted}; }
  &:focus {
    border-color: ${({ theme }) => theme.inputFocus};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.inputFocus}33;
  }
`;

const SubmitBtn = styled.button<{ $loading?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: ${({ theme }) => theme.btnBg};
  color: ${({ theme }) => theme.btnText};
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: ${({ $loading }) => ($loading ? "not-allowed" : "pointer")};
  opacity: ${({ $loading }) => ($loading ? 0.7 : 1)};
  transition: background 0.15s;
  align-self: flex-start;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.btnHover};
  }
`;

const StatusMsg = styled.p<{ $ok: boolean }>`
  font-size: 13px;
  color: ${({ $ok }) => ($ok ? "#1e8e3e" : "#d93025")};
  padding: 8px 12px;
  border-radius: 6px;
  background: ${({ $ok }) => ($ok ? "#e6f4ea" : "#fce8e6")};
`;

// ── Contact detail row ────────────────────────────────────────────────────────

const DetailCard = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;
`;

const DetailItem = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: ${({ theme }) => theme.textChip};
  background: ${({ theme }) => theme.bgChip};
  padding: 8px 14px;
  border-radius: 20px;
  transition: background 0.15s;

  &:hover { background: ${({ theme }) => theme.bgChipHover}; }
  svg { color: ${({ theme }) => theme.textChip}; }
`;

// ── Component ─────────────────────────────────────────────────────────────────

export default function ContactSection() {
  const { name, links, contact } = portfolio;
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!contact.formspreeId) {
      // Fallback: open mailto
      window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\n\n${form.message}`)}`;
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus({ ok: true, msg: "Message sent! I'll get back to you soon." });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({ ok: false, msg: "Something went wrong. Please try emailing me directly." });
      }
    } catch {
      setStatus({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Result card header */}
      <ResultCard>
        <ResultUrl>
          <ResultFavicon><Mail size={10} /></ResultFavicon>
          {links.email}
        </ResultUrl>
        <ResultTitle as="div" style={{ cursor: "default" }}>
          Contact {name}
        </ResultTitle>
        <ResultDescription>
          Have a question, a project idea, or just want to say hi? Fill out the form below or reach out via any of the links.
        </ResultDescription>
      </ResultCard>

      {/* Quick contact links */}
      <DetailCard>
        {links.email && (
          <DetailItem href={`mailto:${links.email}`}>
            <Mail size={15} /> {links.email}
          </DetailItem>
        )}
        {contact.phone && (
          <DetailItem href={`tel:${contact.phone}`}>
            <Phone size={15} /> {contact.phone}
          </DetailItem>
        )}
        {contact.location && (
          <DetailItem as="span" style={{ cursor: "default" }}>
            <MapPin size={15} /> {contact.location}
          </DetailItem>
        )}
        {links.linkedin && (
          <DetailItem href={links.linkedin} target="_blank" rel="noopener noreferrer">
            <Briefcase size={15} /> LinkedIn
          </DetailItem>
        )}
      </DetailCard>

      {/* Contact form */}
      <FormCard>
        <FormTitle>Send a message</FormTitle>
        {!contact.formspreeId && (
          <StatusMsg $ok={false} style={{ marginBottom: 14 }}>
            No Formspree ID set — submitting will open your email client. Add your Formspree ID in <code>data.ts</code> for direct form submission.
          </StatusMsg>
        )}
        <Form onSubmit={handleSubmit}>
          <Row>
            <Group>
              <Label htmlFor="name">Your name</Label>
              <Input id="name" name="name" placeholder="Jane Smith" value={form.name} onChange={handleChange} required />
            </Group>
            <Group>
              <Label htmlFor="email">Your email</Label>
              <Input id="email" name="email" type="email" placeholder="jane@example.com" value={form.email} onChange={handleChange} required />
            </Group>
          </Row>
          <Group>
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" name="subject" placeholder="What's this about?" value={form.subject} onChange={handleChange} required />
          </Group>
          <Group>
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" placeholder="Write your message here..." value={form.message} onChange={handleChange} required />
          </Group>
          {status && <StatusMsg $ok={status.ok}>{status.msg}</StatusMsg>}
          <SubmitBtn type="submit" $loading={loading} disabled={loading}>
            <Send size={14} />
            {loading ? "Sending…" : "Send message"}
          </SubmitBtn>
        </Form>
      </FormCard>
    </>
  );
}
