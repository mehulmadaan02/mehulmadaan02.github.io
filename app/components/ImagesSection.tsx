"use client";

import { useState } from "react";
import styled from "styled-components";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { portfolio } from "../data";

// ── Grid ─────────────────────────────────────────────────────────────────────

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 13px;
  color: ${({ theme }) => theme.textMuted};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 4px;
`;

const Cell = styled.div`
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  cursor: pointer;
  background: ${({ theme }) => theme.bgChip};
  border-radius: 2px;

  &:hover .overlay {
    opacity: 1;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.04);
  }
`;

const Overlay = styled.div.attrs({ className: "overlay" })`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 8px;
  opacity: 0;
  transition: opacity 0.2s;
`;

const ImageTitle = styled.p`
  font-size: 12px;
  color: #fff;
  font-weight: 500;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ImageCategory = styled.span`
  font-size: 10px;
  color: rgba(255, 255, 255, 0.8);
`;

const ZoomIcon = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  color: #fff;
  opacity: 0.85;
`;

const Placeholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: ${({ theme }) => theme.textMuted};
  background: ${({ theme }) => theme.bgChip};
`;

// ── Lightbox ──────────────────────────────────────────────────────────────────

const LbOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.bgOverlay};
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
`;

const LbContent = styled.div`
  position: relative;
  max-width: min(90vw, 900px);
  width: 100%;
  background: ${({ theme }) => theme.bgElevated};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
`;

const LbImage = styled.div`
  width: 100%;
  max-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
  overflow: hidden;

  img {
    max-width: 100%;
    max-height: 70vh;
    object-fit: contain;
  }
`;

const LbFooter = styled.div`
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const LbMeta = styled.div``;

const LbTitle = styled.p`
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;

const LbCategory = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.textMuted};
  margin-top: 2px;
`;

const LbNav = styled.div`
  display: flex;
  gap: 8px;
`;

const NavBtn = styled.button`
  background: ${({ theme }) => theme.bgNavHover};
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({ theme }) => theme.text};
  transition: background 0.15s;

  &:hover { background: ${({ theme }) => theme.border}; }
  &:disabled { opacity: 0.3; cursor: default; }
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.5);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #fff;
  z-index: 1;
  transition: background 0.15s;

  &:hover { background: rgba(0, 0, 0, 0.75); }
`;

const Counter = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.textMuted};
  min-width: 48px;
  text-align: center;
`;

// ── Component ─────────────────────────────────────────────────────────────────

export default function ImagesSection() {
  const images = portfolio.images;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const open = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((i) => (i! > 0 ? i! - 1 : images.length - 1));
  const next = () => setLightboxIndex((i) => (i! < images.length - 1 ? i! + 1 : 0));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <div style={{ paddingTop: 16 }} onKeyDown={handleKeyDown}>
      <Toolbar>
        {images.length} photos
      </Toolbar>

      <Grid>
        {images.map((img, i) => (
          <Cell key={i} onClick={() => open(i)}>
            <img
              src={img.src}
              alt={img.title}
              onError={(e) => {
                const el = e.target as HTMLImageElement;
                el.style.display = "none";
                el.nextElementSibling?.removeAttribute("style");
              }}
            />
            <Placeholder style={{ display: "none" }}>📷</Placeholder>
            <Overlay>
              <ZoomIcon><ZoomIn size={16} /></ZoomIcon>
              <ImageTitle>{img.title}</ImageTitle>
              <ImageCategory>{img.category}</ImageCategory>
            </Overlay>
          </Cell>
        ))}
      </Grid>

      {lightboxIndex !== null && (
        <LbOverlay onClick={close}>
          <LbContent onClick={(e) => e.stopPropagation()}>
            <CloseBtn onClick={close}><X size={16} /></CloseBtn>
            <LbImage>
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].title}
              />
            </LbImage>
            <LbFooter>
              <LbMeta>
                <LbTitle>{images[lightboxIndex].title}</LbTitle>
                <LbCategory>{images[lightboxIndex].category}</LbCategory>
              </LbMeta>
              <LbNav>
                <NavBtn onClick={prev} disabled={images.length <= 1}>
                  <ChevronLeft size={18} />
                </NavBtn>
                <Counter>{lightboxIndex + 1} / {images.length}</Counter>
                <NavBtn onClick={next} disabled={images.length <= 1}>
                  <ChevronRight size={18} />
                </NavBtn>
              </LbNav>
            </LbFooter>
          </LbContent>
        </LbOverlay>
      )}
    </div>
  );
}
