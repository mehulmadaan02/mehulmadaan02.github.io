"use client";

import styled from "styled-components";

// ── Layout ───────────────────────────────────────────────────────────────────

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.bg};
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  position: sticky;
  top: 0;
  background: ${({ theme }) => theme.bg};
  z-index: 100;

  @media (max-width: 640px) {
    padding: 10px 12px;
    gap: 10px;
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  flex-shrink: 0;
`;

export const IconBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.textMuted};
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.bgNavHover};
  }
`;

export const AccountAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ theme }) => theme.btnBg};
  color: ${({ theme }) => theme.btnText};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
`;

export const SearchBarWrapper = styled.div`
  flex: 1;
  max-width: 580px;
`;

export const SearchBar = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.borderInput};
  border-radius: 24px;
  padding: 8px 16px;
  gap: 10px;
  background: ${({ theme }) => theme.bgSearch};
  box-shadow: ${({ theme }) => theme.shadow};
  color: ${({ theme }) => theme.text};
`;

export const SearchText = styled.span`
  flex: 1;
  font-size: 15px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${({ theme }) => theme.text};
`;

// ── Nav tabs ─────────────────────────────────────────────────────────────────

export const NavTabs = styled.nav`
  display: flex;
  gap: 0;
  padding: 0 24px 0 160px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.bg};
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }

  @media (max-width: 1100px) {
    padding-left: 80px;
  }

  @media (max-width: 900px) {
    padding-left: 24px;
  }

  @media (max-width: 640px) {
    padding: 0 8px;
  }
`;

export const NavTab = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 13px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  color: ${({ $active, theme }) => ($active ? theme.navActive : theme.textMuted)};
  border-bottom: 3px solid ${({ $active, theme }) => ($active ? theme.navBorder : "transparent")};
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  transition: color 0.15s, background 0.15s;

  &:hover {
    color: ${({ theme }) => theme.navActive};
    background: ${({ theme }) => theme.bgNavHover};
    border-radius: 4px 4px 0 0;
  }
`;

// ── Content layout ───────────────────────────────────────────────────────────

export const ContentWrapper = styled.div<{ $twoCol?: boolean }>`
  display: ${({ $twoCol }) => ($twoCol ? "grid" : "block")};
  grid-template-columns: ${({ $twoCol }) => ($twoCol ? "minmax(0, 650px) 340px" : "unset")};
  gap: 0 40px;
  padding: 0 24px 60px 160px;
  max-width: ${({ $twoCol }) => ($twoCol ? "1260px" : "880px")};
  width: 100%;

  @media (max-width: 1100px) {
    padding-left: 80px;
  }

  @media (max-width: 900px) {
    display: block;
    padding-left: 24px;
    max-width: 720px;
  }

  @media (max-width: 640px) {
    padding: 0 12px 40px;
  }
`;

export const SkillCategoryLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin: 14px 0 6px;

  svg { flex-shrink: 0; }
`;

export const ReadMoreBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 13px;
  color: ${({ theme }) => theme.textLink};
  padding: 4px 0;
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  &:hover { text-decoration: underline; }
`;

export const ResultsColumn = styled.div`
  min-width: 0;
  padding-top: 20px;
`;

export const KnowledgeColumn = styled.div`
  padding-top: 20px;

  @media (max-width: 900px) {
    display: none;
  }
`;

// ── Result card ──────────────────────────────────────────────────────────────

export const ResultCount = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 20px;
`;

export const ResultCard = styled.div`
  margin-bottom: 32px;
`;

export const ResultUrl = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 2px;
`;

export const ResultFavicon = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${({ theme }) => theme.faviconBg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: ${({ theme }) => theme.faviconColor};
  flex-shrink: 0;
`;

export const ResultTitle = styled.a`
  font-size: 20px;
  color: ${({ theme }) => theme.textLink};
  line-height: 1.3;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
  cursor: pointer;

  &:hover { text-decoration: underline; }
`;

export const ResultDescription = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.58;
`;

// ── Chips ────────────────────────────────────────────────────────────────────

export const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
`;

export const Chip = styled.span`
  background: ${({ theme }) => theme.bgChip};
  color: ${({ theme }) => theme.textChip};
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 12px;
  font-weight: 500;
  transition: background 0.15s;
  cursor: default;

  &[href], &[onClick] {
    cursor: pointer;
    &:hover { background: ${({ theme }) => theme.bgChipHover}; }
  }
`;

export const BulletList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const BulletItem = styled.li`
  font-size: 14px;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.58;
  padding-left: 14px;
  position: relative;

  &::before {
    content: "–";
    position: absolute;
    left: 0;
    color: ${({ theme }) => theme.textMuted};
  }
`;

export const SectionLabel = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 14px;
  font-style: italic;
`;

// ── Google-style Logo ─────────────────────────────────────────────────────────

export const GoogleLogo = styled.div`
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.5px;
  flex-shrink: 0;
  cursor: pointer;

  span:nth-child(1) { color: ${({ theme }) => theme.g1}; }
  span:nth-child(2) { color: ${({ theme }) => theme.g2}; }
  span:nth-child(3) { color: ${({ theme }) => theme.g3}; }
  span:nth-child(4) { color: ${({ theme }) => theme.g1}; }
  span:nth-child(5) { color: ${({ theme }) => theme.g4}; }
  span:nth-child(6) { color: ${({ theme }) => theme.g2}; }
`;

// ── Footer ────────────────────────────────────────────────────────────────────

export const Footer = styled.footer`
  background: ${({ theme }) => theme.bgSecondary};
  border-top: 1px solid ${({ theme }) => theme.border};
  padding: 14px 24px;
  font-size: 13px;
  color: ${({ theme }) => theme.textMuted};
  text-align: center;
  margin-top: auto;
`;
