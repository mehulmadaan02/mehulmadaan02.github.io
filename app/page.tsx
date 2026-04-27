"use client";

import { useState } from "react";
import {
  Search,
  Briefcase,
  Code2,
  Zap,
  GraduationCap,
  Images,
  Mail,
  LayoutGrid,
  Sun,
  Moon,
  ExternalLink,
  Terminal,
  Layers,
  Cloud,
  Wrench,
  GitBranch,
  Brain,
  Users,
} from "lucide-react";

const SKILL_ICONS: Record<string, React.ReactNode> = {
  Languages:     <Terminal size={13} />,
  Frameworks:    <Layers   size={13} />,
  Cloud:         <Cloud    size={13} />,
  Tools:         <Wrench   size={13} />,
  DevOps:        <GitBranch size={13} />,
  "ML/AI":       <Brain    size={13} />,
  Collaboration: <Users    size={13} />,
};

import { portfolio } from "./data";
import { useAppTheme } from "./context/ThemeContext";
import {
  PageWrapper,
  Header,
  HeaderRight,
  IconBtn,
  AccountAvatar,
  SearchBarWrapper,
  SearchBar,
  SearchText,
  NavTabs,
  NavTab,
  ContentWrapper,
  ResultsColumn,
  KnowledgeColumn,
  ResultCount,
  ResultCard,
  ResultUrl,
  ResultFavicon,
  ResultTitle,
  ResultDescription,
  ChipList,
  Chip,
  SectionLabel,
  BulletList,
  BulletItem,
  Footer,
  GoogleLogo,
  ReadMoreBtn,
  SkillCategoryLabel,
} from "./components/Styles";

function Description({ value }: { value: string | string[] }) {
  if (Array.isArray(value)) {
    return (
      <BulletList>
        {value.map((item, i) => <BulletItem key={i}>{item}</BulletItem>)}
      </BulletList>
    );
  }
  return <ResultDescription>{value}</ResultDescription>;
}
import KnowledgePanel from "./components/KnowledgePanel";
import PeopleAlsoAsk from "./components/PeopleAlsoAsk";
import ImagesSection from "./components/ImagesSection";
import ContactSection from "./components/ContactSection";

const TABS = [
  { id: "All",        label: "All",        Icon: LayoutGrid },
  { id: "Experience", label: "Experience", Icon: Briefcase },
  { id: "Projects",   label: "Projects",   Icon: Code2 },
  { id: "Skills",     label: "Skills",     Icon: Zap },
  { id: "Education",  label: "Education",  Icon: GraduationCap },
  { id: "Images",     label: "Images",     Icon: Images },
  { id: "Contact",    label: "Contact",    Icon: Mail },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("All");
  const [expandedExp, setExpandedExp] = useState<Set<string>>(new Set());
  const { isDark, toggleTheme } = useAppTheme();
  const { name, role, tagline, about, links, skills, experience, projects, education } = portfolio;
  const [firstName] = name.split(" ");

  const toggleExp = (key: string) =>
    setExpandedExp(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });

  const show = (tab: Exclude<TabId, "All" | "Images" | "Contact">) =>
    activeTab === "All" || activeTab === tab;

  const totalResults =
    experience.length + projects.length + education.length + 2;

  return (
    <PageWrapper>
      {/* ── Header ── */}
      <Header>
        <GoogleLogo onClick={() => setActiveTab("All")}>
          <span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span>
        </GoogleLogo>

        <SearchBarWrapper>
          <SearchBar>
            <Search size={18} color="var(--sc-muted, #9aa0a6)" />
            <SearchText>{name} — {role}</SearchText>
          </SearchBar>
        </SearchBarWrapper>

        <HeaderRight>
          <IconBtn onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </IconBtn>
          <AccountAvatar title="Account">
            {firstName?.[0] ?? "U"}
          </AccountAvatar>
        </HeaderRight>
      </Header>

      {/* ── Nav tabs ── */}
      <NavTabs>
        {TABS.map(({ id, label, Icon }) => (
          <NavTab key={id} $active={activeTab === id} onClick={() => setActiveTab(id)}>
            <Icon size={15} />
            {label}
          </NavTab>
        ))}
      </NavTabs>

      {/* ── Images tab (full-width) ── */}
      {activeTab === "Images" && (
        <ContentWrapper>
          <ImagesSection />
        </ContentWrapper>
      )}

      {/* ── Contact tab ── */}
      {activeTab === "Contact" && (
        <ContentWrapper>
          <ContactSection />
        </ContentWrapper>
      )}

      {/* ── All / filtered result tabs ── */}
      {activeTab !== "Images" && activeTab !== "Contact" && (
        <ContentWrapper $twoCol={activeTab === "All"}>
          <ResultsColumn>
            <ResultCount>About {totalResults} results</ResultCount>

            {/* About */}
            {activeTab === "All" && (
              <ResultCard>
                <ResultUrl>
                  <ResultFavicon>{firstName?.[0]}</ResultFavicon>
                  {links.github.replace("https://", "")} › about
                </ResultUrl>
                <ResultTitle href={links.github} target="_blank" rel="noopener noreferrer">
                  {name} — {tagline}
                  <ExternalLink size={14} />
                </ResultTitle>
                <ResultDescription>{about}</ResultDescription>
                <ChipList>
                  {links.github && (
                    <Chip as="a" href={links.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </Chip>
                  )}
                  {links.linkedin && (
                    <Chip as="a" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </Chip>
                  )}
                  {links.twitter && (
                    <Chip as="a" href={links.twitter} target="_blank" rel="noopener noreferrer">
                      Twitter
                    </Chip>
                  )}
                  {links.email && (
                    <Chip as="a" href={`mailto:${links.email}`}>
                      Email
                    </Chip>
                  )}
                  {links.resume && (
                    <Chip as="a" href={links.resume} target="_blank" rel="noopener noreferrer">
                      Resume ↗
                    </Chip>
                  )}
                </ChipList>
              </ResultCard>
            )}

            {/* People Also Ask (All tab only) */}
            {activeTab === "All" && <PeopleAlsoAsk />}

            {/* Experience */}
            {show("Experience") && (
              <>
                <SectionLabel>
                  <Briefcase size={12} style={{ display: "inline", marginRight: 4 }} />
                  Work Experience
                </SectionLabel>
                {experience.map((job) => {
                  const key = job.company + job.role;
                  const isExpanded = expandedExp.has(key);

                  if (activeTab === "All") {
                    const preview = Array.isArray(job.description)
                      ? job.description.slice(0, 2)
                      : [job.description];
                    const hasMore = Array.isArray(job.description) && job.description.length > 2;
                    const displayed = isExpanded ? job.description : preview;

                    return (
                      <ResultCard key={key}>
                        <ResultUrl>
                          <ResultFavicon>{job.company.charAt(0)}</ResultFavicon>
                          {job.url.replace("https://", "")} · {job.period}
                        </ResultUrl>
                        <ResultTitle
                          as="div"
                          onClick={() => toggleExp(key)}
                          style={{ cursor: "pointer" }}
                        >
                          {job.role} — {job.company}
                        </ResultTitle>
                        <Description value={displayed} />
                        {hasMore && (
                          <ReadMoreBtn onClick={() => toggleExp(key)}>
                            {isExpanded ? "Read less ▲" : "Read more ▼"}
                          </ReadMoreBtn>
                        )}
                      </ResultCard>
                    );
                  }

                  return (
                    <ResultCard key={key}>
                      <ResultUrl>
                        <ResultFavicon>{job.company.charAt(0)}</ResultFavicon>
                        {job.url.replace("https://", "")} · {job.period}
                      </ResultUrl>
                      <ResultTitle href={job.url} target="_blank" rel="noopener noreferrer">
                        {job.role} — {job.company}
                        <ExternalLink size={14} />
                      </ResultTitle>
                      <Description value={job.description} />
                    </ResultCard>
                  );
                })}
              </>
            )}

            {/* Projects */}
            {show("Projects") && (
              <>
                <SectionLabel>
                  <Code2 size={12} style={{ display: "inline", marginRight: 4 }} />
                  Projects
                </SectionLabel>
                {projects.map((project) => (
                  <ResultCard key={project.name}>
                    <ResultUrl>
                      <ResultFavicon>{"{ }"}</ResultFavicon>
                      {(project.github || project.live || "github.com").replace("https://", "")}
                    </ResultUrl>
                    <ResultTitle
                      href={project.github || project.live || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.name}
                      <ExternalLink size={14} />
                    </ResultTitle>
                    <Description value={project.description} />
                    <ChipList>
                      {project.tech.map((t) => <Chip key={t}>{t}</Chip>)}
                      {project.live && (
                        <Chip
                          as="a"
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ background: "#e6f4ea", color: "#1e8e3e" }}
                        >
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
                <SectionLabel>
                  <Zap size={12} style={{ display: "inline", marginRight: 4 }} />
                  Technical Skills
                </SectionLabel>
                <ResultCard>
                  <ResultUrl>
                    <ResultFavicon>★</ResultFavicon>
                    {name.toLowerCase().replace(/\s+/g, "")} › skills
                  </ResultUrl>
                  <ResultTitle as="div" style={{ cursor: "default", color: "inherit" }}>
                    Skills &amp; Technologies
                  </ResultTitle>
                  {skills.map((group) => (
                    <div key={group.category}>
                      <SkillCategoryLabel>
                        {SKILL_ICONS[group.category]}
                        {group.category}
                      </SkillCategoryLabel>
                      <ChipList>
                        {group.items.map((item) => <Chip key={item}>{item}</Chip>)}
                      </ChipList>
                    </div>
                  ))}
                </ResultCard>
              </>
            )}

            {/* Education */}
            {show("Education") && (
              <>
                <SectionLabel>
                  <GraduationCap size={12} style={{ display: "inline", marginRight: 4 }} />
                  Education
                </SectionLabel>
                {education.map((edu) => (
                  <ResultCard key={edu.school}>
                    <ResultUrl>
                      <ResultFavicon>{edu.school.charAt(0)}</ResultFavicon>
                      {edu.url.replace("https://", "")} · {edu.period}
                    </ResultUrl>
                    <ResultTitle href={edu.url} target="_blank" rel="noopener noreferrer">
                      {edu.degree} — {edu.school}
                      <ExternalLink size={14} />
                    </ResultTitle>
                    {edu.description && <Description value={edu.description} />}
                  </ResultCard>
                ))}
              </>
            )}
          </ResultsColumn>

          {/* Knowledge panel — visible only on "All" tab, desktop */}
          {activeTab === "All" && (
            <KnowledgeColumn>
              <KnowledgePanel />
            </KnowledgeColumn>
          )}
        </ContentWrapper>
      )}

      <Footer>
        Built by {name} · {new Date().getFullYear()}
      </Footer>
    </PageWrapper>
  );
}
