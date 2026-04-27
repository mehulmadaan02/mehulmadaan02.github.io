"use client";

import { useState } from "react";
import styled from "styled-components";
import { ChevronDown } from "lucide-react";
import { portfolio } from "../data";

const Container = styled.div`
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  margin-bottom: 32px;
  overflow: hidden;
`;

const SectionTitle = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  padding: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

const Item = styled.div<{ $last?: boolean }>`
  border-bottom: ${({ $last, theme }) => ($last ? "none" : `1px solid ${theme.border}`)};
`;

const Question = styled.button<{ $open: boolean }>`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.bgNavHover};
  }

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.textMuted};
    transition: transform 0.2s ease;
    transform: ${({ $open }) => ($open ? "rotate(180deg)" : "rotate(0deg)")};
  }
`;

const Answer = styled.div<{ $open: boolean }>`
  max-height: ${({ $open }) => ($open ? "400px" : "0")};
  overflow: hidden;
  transition: max-height 0.25s ease;
`;

const AnswerInner = styled.div`
  padding: 0 16px 16px;
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.textSecondary};
  border-top: 1px solid ${({ theme }) => theme.border};
  padding-top: 12px;
`;

export default function PeopleAlsoAsk() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = portfolio.peopleAlsoAsk;

  return (
    <Container>
      <SectionTitle>People also ask</SectionTitle>
      {items.map((item, i) => (
        <Item key={i} $last={i === items.length - 1}>
          <Question
            $open={openIndex === i}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            {item.question}
            <ChevronDown size={18} />
          </Question>
          <Answer $open={openIndex === i}>
            <AnswerInner>{item.answer}</AnswerInner>
          </Answer>
        </Item>
      ))}
    </Container>
  );
}
