"use client";

import { useState } from "react";
import { portfolio } from "./data";
import {
  PageWrapper,
  Header,
  Main,
  GoogleLogo,
  SearchBarWrapper,
  SearchBar,
  SearchText,
  NavTabs,
  NavTab,
  ResultCount,
  ResultCard,
  ResultUrl,
  ResultFavicon,
  ResultTitle,
  ResultDescription,
  ChipList,
  Chip,
  SectionLabel,
  Footer,
} from "./components/Styles";

const TABS = ["All", "Experience", "Projects", "Skills", "Education"] as const;
type Tab = (typeof TABS)[number];

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const { name, role, tagline, about, links, skills, experience, projects, education } = portfolio;

  const show = (tab: Tab) => activeTab === "All" || activeTab === tab;

  return (
    <PageWrapper>
      {/* ── Header ── */}
      <Header>
        <GoogleLogo aria-label="Portfolio">
          <span>P</span><span>o</span><span>r</span><span>t</span><span>f</span><span>o</span>
        </GoogleLogo>
        <SearchBarWrapper>
          <SearchBar>
            <SearchIcon />
            <SearchText>{name} — {role}</SearchText>
          </SearchBar>
        </SearchBarWrapper>
      </Header>

      {/* ── Nav tabs ── */}
      <NavTabs>
        {TABS.map((tab) => (
          <NavTab key={tab} $active={activeTab === tab} onClick={() => setActiveTab(tab)}>
            {tab}
          </NavTab>
        ))}
      </NavTabs>

      {/* ── Results ── */}
      <Main>
        <ResultCount>About {experience.length + projects.length + education.length + 2} results</ResultCount>

        {/* About */}
        {show("All") && (
          <ResultCard>
            <ResultUrl>
              <ResultFavicon>{name.charAt(0)}</ResultFavicon>
              {links.github.replace("https://", "")} › about
            </ResultUrl>
            <ResultTitle href={links.github} target="_blank" rel="noopener noreferrer">
              {name} — {tagline}
            </ResultTitle>
            <ResultDescription>{about}</ResultDescription>
            <ChipList style={{ marginTop: 12 }}>
              {links.github && (
                <Chip as="a" href={links.github} target="_blank" rel="noopener noreferrer" style={{ cursor: "pointer" }}>
                  GitHub
                </Chip>
              )}
              {links.linkedin && (
                <Chip as="a" href={links.linkedin} target="_blank" rel="noopener noreferrer" style={{ cursor: "pointer" }}>
                  LinkedIn
                </Chip>
              )}
              {links.twitter && (
                <Chip as="a" href={links.twitter} target="_blank" rel="noopener noreferrer" style={{ cursor: "pointer" }}>
                  Twitter
                </Chip>
              )}
              {links.email && (
                <Chip as="a" href={`mailto:${links.email}`} style={{ cursor: "pointer" }}>
                  Email
                </Chip>
              )}
              {links.resume && (
                <Chip as="a" href={links.resume} target="_blank" rel="noopener noreferrer" style={{ cursor: "pointer" }}>
                  Resume
                </Chip>
              )}
            </ChipList>
          </ResultCard>
        )}

        {/* Experience */}
        {show("Experience") && (
          <>
            <SectionLabel>Work Experience</SectionLabel>
            {experience.map((job) => (
              <ResultCard key={job.company + job.role}>
                <ResultUrl>
                  <ResultFavicon>{job.company.charAt(0)}</ResultFavicon>
                  {job.url.replace("https://", "")} · {job.period}
                </ResultUrl>
                <ResultTitle href={job.url} target="_blank" rel="noopener noreferrer">
                  {job.role} — {job.company} <ExternalIcon />
                </ResultTitle>
                <ResultDescription>{job.description}</ResultDescription>
              </ResultCard>
            ))}
          </>
        )}

        {/* Projects */}
        {show("Projects") && (
          <>
            <SectionLabel>Projects</SectionLabel>
            {projects.map((project) => (
              <ResultCard key={project.name}>
                <ResultUrl>
                  <ResultFavicon>{"{ }"}</ResultFavicon>
                  {project.github
                    ? project.github.replace("https://", "")
                    : project.live
                    ? project.live.replace("https://", "")
                    : "github.com"}
                </ResultUrl>
                <ResultTitle
                  href={project.github || project.live || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.name} <ExternalIcon />
                </ResultTitle>
                <ResultDescription>{project.description}</ResultDescription>
                <ChipList>
                  {project.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                  {project.live && (
                    <Chip as="a" href={project.live} target="_blank" rel="noopener noreferrer" style={{ cursor: "pointer", background: "#e6f4ea", color: "#1e8e3e" }}>
                      Live Demo ↗
                    </Chip>
                  )}
                </ChipList>
              </ResultCard>
            ))}
          </>
        )}

        {/* Skills */}
        {show("Skills") && (
          <>
            <SectionLabel>Technical Skills</SectionLabel>
            <ResultCard>
              <ResultUrl>
                <ResultFavicon>★</ResultFavicon>
                {name.toLowerCase().replace(" ", "")} › skills
              </ResultUrl>
              <ResultTitle as="div" style={{ color: "#202124", cursor: "default" }}>
                Skills &amp; Technologies
              </ResultTitle>
              <ResultDescription>
                Here are the tools, languages, and frameworks I work with.
              </ResultDescription>
              <ChipList>
                {skills.map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </ChipList>
            </ResultCard>
          </>
        )}

        {/* Education */}
        {show("Education") && (
          <>
            <SectionLabel>Education</SectionLabel>
            {education.map((edu) => (
              <ResultCard key={edu.school}>
                <ResultUrl>
                  <ResultFavicon>{edu.school.charAt(0)}</ResultFavicon>
                  {edu.url.replace("https://", "")} · {edu.period}
                </ResultUrl>
                <ResultTitle href={edu.url} target="_blank" rel="noopener noreferrer">
                  {edu.degree} — {edu.school} <ExternalIcon />
                </ResultTitle>
              </ResultCard>
            ))}
          </>
        )}
      </Main>

      {/* ── Footer ── */}
      <Footer>
        Built by {name} · {new Date().getFullYear()}
      </Footer>
    </PageWrapper>
  );
}
