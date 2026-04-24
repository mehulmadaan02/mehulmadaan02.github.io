"use client";

import styled from "styled-components";

// ── Layout ──────────────────────────────────────────────────────────────────

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 24px;
  border-bottom: 1px solid #ebebeb;
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 10;

  @media (max-width: 600px) {
    flex-wrap: wrap;
    padding: 12px 16px;
  }
`;

export const Main = styled.main`
  flex: 1;
  max-width: 720px;
  padding: 20px 24px 60px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

// ── Header elements ──────────────────────────────────────────────────────────

export const GoogleLogo = styled.div`
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.5px;
  flex-shrink: 0;

  span:nth-child(1) { color: #4285f4; }
  span:nth-child(2) { color: #ea4335; }
  span:nth-child(3) { color: #fbbc05; }
  span:nth-child(4) { color: #4285f4; }
  span:nth-child(5) { color: #34a853; }
  span:nth-child(6) { color: #ea4335; }
`;

export const SearchBarWrapper = styled.div`
  flex: 1;
  max-width: 580px;
`;

export const SearchBar = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #dfe1e5;
  border-radius: 24px;
  padding: 8px 16px;
  gap: 12px;
  font-size: 16px;
  color: #202124;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);

  svg {
    color: #9aa0a6;
    flex-shrink: 0;
  }
`;

export const SearchText = styled.span`
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const NavTabs = styled.nav`
  display: flex;
  gap: 4px;
  padding: 4px 24px 0;
  border-bottom: 1px solid #ebebeb;
  overflow-x: auto;

  @media (max-width: 600px) {
    padding: 4px 16px 0;
  }
`;

export const NavTab = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 13px;
  padding: 10px 12px;
  color: ${({ $active }) => ($active ? "#1a73e8" : "#5f6368")};
  border-bottom: ${({ $active }) => ($active ? "3px solid #1a73e8" : "3px solid transparent")};
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  white-space: nowrap;
  transition: color 0.15s;

  &:hover {
    color: #1a73e8;
    background: #f1f3f4;
    border-radius: 4px 4px 0 0;
  }
`;

// ── Result count ─────────────────────────────────────────────────────────────

export const ResultCount = styled.p`
  font-size: 13px;
  color: #70757a;
  margin-bottom: 20px;
`;

// ── Search Result Card ────────────────────────────────────────────────────────

export const ResultCard = styled.div`
  margin-bottom: 32px;
`;

export const ResultUrl = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #202124;
  margin-bottom: 2px;
`;

export const ResultFavicon = styled.div`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #e8f0fe;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: #1a73e8;
  flex-shrink: 0;
`;

export const ResultTitle = styled.a`
  font-size: 20px;
  color: #1a0dab;
  line-height: 1.3;
  display: block;
  margin-bottom: 4px;

  &:hover {
    text-decoration: underline;
  }
`;

export const ResultDescription = styled.p`
  font-size: 14px;
  color: #4d5156;
  line-height: 1.58;
`;

// ── Skills chips ──────────────────────────────────────────────────────────────

export const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
`;

export const Chip = styled.span`
  background: #e8f0fe;
  color: #1a73e8;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 12px;
  font-weight: 500;
`;

// ── Section heading (inline label) ───────────────────────────────────────────

export const SectionLabel = styled.p`
  font-size: 13px;
  color: #70757a;
  margin-bottom: 14px;
  font-style: italic;
`;

// ── Footer ────────────────────────────────────────────────────────────────────

export const Footer = styled.footer`
  background: #f2f2f2;
  border-top: 1px solid #e0e0e0;
  padding: 14px 24px;
  font-size: 13px;
  color: #70757a;
  text-align: center;
`;
