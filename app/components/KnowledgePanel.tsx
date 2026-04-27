"use client";

import styled from "styled-components";
import { Code2, Briefcase, X, Mail, FileText, MapPin, Calendar } from "lucide-react";
import { portfolio } from "../data";

const Card = styled.aside`
  background: ${({ theme }) => theme.bgKnowledge};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  overflow: hidden;
  position: sticky;
  top: 80px;
`;

const ProfileImage = styled.div`
  width: 100%;
  aspect-ratio: 1;
  background: ${({ theme }) => theme.bgChip};
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

const PlaceholderAvatar = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 72px;
  font-weight: 700;
  color: ${({ theme }) => theme.textChip};
  background: ${({ theme }) => theme.bgChip};
`;

const Body = styled.div`
  padding: 16px;
`;

const Name = styled.h2`
  font-size: 22px;
  font-weight: 400;
  color: ${({ theme }) => theme.text};
  margin-bottom: 2px;
`;

const Role = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 12px;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.border};
  margin: 12px 0;
`;

const Summary = styled.p`
  font-size: 13px;
  line-height: 1.6;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 12px;
`;

const FactList = styled.dl`
  font-size: 13px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 12px;
  margin-bottom: 12px;
`;

const FactLabel = styled.dt`
  color: ${({ theme }) => theme.textMuted};
  font-weight: 500;
  white-space: nowrap;
`;

const FactValue = styled.dd`
  color: ${({ theme }) => theme.textSecondary};
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 6px;

  svg { color: ${({ theme }) => theme.textMuted}; flex-shrink: 0; }
`;

const LinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 4px;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: ${({ theme }) => theme.textChip};
  background: ${({ theme }) => theme.bgChip};
  padding: 5px 10px;
  border-radius: 12px;
  transition: background 0.15s;

  &:hover { background: ${({ theme }) => theme.bgChipHover}; }
  svg { width: 13px; height: 13px; }
`;

export default function KnowledgePanel() {
  const { name, role, links, knowledgePanel } = portfolio;
  const [firstName] = name.split(" ");

  return (
    <Card>
      <ProfileImage>
        {knowledgePanel.image ? (
          <img
            src={knowledgePanel.image}
            alt={name}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
              (e.target as HTMLImageElement).parentElement!.querySelector(".fallback")?.removeAttribute("style");
            }}
          />
        ) : null}
        <PlaceholderAvatar
          className="fallback"
          style={knowledgePanel.image ? { display: "none" } : {}}
        >
          {firstName?.[0] ?? "?"}
        </PlaceholderAvatar>
      </ProfileImage>

      <Body>
        <Name>{name}</Name>
        <Role>{role}</Role>

        <MetaRow>
          <MapPin size={14} />
          {knowledgePanel.location}
        </MetaRow>
        <MetaRow>
          <Calendar size={14} />
          Born {knowledgePanel.born}
        </MetaRow>

        <Divider />
        <Summary>{knowledgePanel.summary}</Summary>

        {knowledgePanel.quickFacts.length > 0 && (
          <>
            <Divider />
            <FactList>
              {knowledgePanel.quickFacts.map((f) => (
                <>
                  <FactLabel key={f.label + "-label"}>{f.label}</FactLabel>
                  <FactValue key={f.label + "-value"}>{f.value}</FactValue>
                </>
              ))}
            </FactList>
          </>
        )}

        <Divider />
        <LinksRow>
          {links.github && (
            <SocialLink href={links.github} target="_blank" rel="noopener noreferrer">
              <Code2 /> GitHub
            </SocialLink>
          )}
          {links.linkedin && (
            <SocialLink href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <Briefcase /> LinkedIn
            </SocialLink>
          )}
          {links.twitter && (
            <SocialLink href={links.twitter} target="_blank" rel="noopener noreferrer">
              <X /> Twitter / X
            </SocialLink>
          )}
          {links.email && (
            <SocialLink href={`mailto:${links.email}`}>
              <Mail /> Email
            </SocialLink>
          )}
          {links.resume && (
            <SocialLink href={links.resume} target="_blank" rel="noopener noreferrer">
              <FileText /> Resume
            </SocialLink>
          )}
        </LinksRow>
      </Body>
    </Card>
  );
}
