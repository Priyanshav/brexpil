'use client';

import * as THREE from 'three';

/**
 * Generates a realistic lenticular beveled film-coated tablet geometry
 * using LatheGeometry so specular reflections roll naturally across the dome.
 */
export function createBeveledTabletGeometry(radius = 0.34, thickness = 0.13): THREE.BufferGeometry {
  const half = thickness / 2;
  const edge = half * 0.38;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0, -half),
    new THREE.Vector2(radius * 0.35, -half * 0.96),
    new THREE.Vector2(radius * 0.7, -half * 0.8),
    new THREE.Vector2(radius * 0.94, -edge),
    new THREE.Vector2(radius, -edge * 0.45),
    new THREE.Vector2(radius, edge * 0.45),
    new THREE.Vector2(radius * 0.94, edge),
    new THREE.Vector2(radius * 0.7, half * 0.8),
    new THREE.Vector2(radius * 0.35, half * 0.96),
    new THREE.Vector2(0, half),
  ];
  const geo = new THREE.LatheGeometry(pts, 44);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a crisp procedural brushed aluminum texture for blister foil backing.
 */
export function createFoilTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#D7E3EA');
  grad.addColorStop(0.5, '#F0F6F9');
  grad.addColorStop(1, '#BACBD6');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle horizontal brushed metallic streaks
  for (let y = 0; y < 256; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(7,29,43,0.04)';
    ctx.fillRect(0, y, 256, 1);
  }

  // Subtle diamond crimp border grid
  ctx.strokeStyle = 'rgba(21, 87, 111, 0.14)';
  ctx.lineWidth = 1;
  for (let i = -256; i < 512; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + 256, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a sharp front carton label texture for the representative 3D pack
 * displaying authentic strength band color, tablet dosage form, and brand wordmark.
 * Explicitly marked as "3D Preview" in UI chrome.
 */
export function createCartonFaceTexture({
  dose,
  bandColor,
  packText,
  logoImg,
}: {
  dose: string;
  bandColor: string;
  packText: string;
  logoImg?: HTMLImageElement | null;
}): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Clinical satin white background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#FAFCFD');
  bg.addColorStop(1, '#E6F0F4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top deep medical green hairline
  ctx.fillStyle = '#174C43';
  ctx.fillRect(0, 0, w, 14);

  // Pack count top right
  ctx.fillStyle = '#485C55';
  ctx.font = '600 28px Inter, Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(packText, w - 58, 72);

  // Generic subtitle
  ctx.textAlign = 'left';
  ctx.fillStyle = '#263832';
  ctx.font = '600 46px Inter, Arial, sans-serif';
  ctx.fillText(`Brexpiprazole Tablets ${dose}`, 60, 152);

  // Authentic Brexpil logo if loaded, else clean typographic wordmark
  if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
    const ratio = logoImg.naturalWidth / logoImg.naturalHeight;
    const drawH = 128;
    const drawW = drawH * ratio;
    ctx.drawImage(logoImg, 58, 198, Math.min(drawW, 560), drawH);
  } else {
    ctx.fillStyle = '#11445C';
    ctx.font = '800 128px Manrope, Arial, sans-serif';
    ctx.fillText('Brexpil™', 58, 305);
  }

  // Strength badge right side
  ctx.fillStyle = bandColor;
  ctx.beginPath();
  ctx.roundRect(w - 285, 224, 225, 96, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(7,29,43,0.16)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#263832';
  ctx.font = '700 48px "IBM Plex Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(dose, w - 172, 290);

  // Prescription strip note
  ctx.textAlign = 'left';
  ctx.fillStyle = '#485C55';
  ctx.font = '500 24px Inter, Arial, sans-serif';
  ctx.fillText('Film-Coated Tablets · Once Daily · Store ≤ 30°C', 60, 396);
  ctx.fillText('Schedule H Prescription Drug — For RMP Use Only', 60, 434);

  // Bottom strength-color band
  ctx.fillStyle = bandColor;
  ctx.fillRect(0, h - 130, w, 130);

  // Subtle accent line above band
  ctx.fillStyle = '#263832';
  ctx.globalAlpha = 0.08;
  ctx.fillRect(0, h - 134, w, 4);
  ctx.globalAlpha = 1;

  // Division footer on band
  ctx.fillStyle = '#263832';
  ctx.font = '700 32px Inter, Arial, sans-serif';
  ctx.fillText('Alteus', 60, h - 54);
  ctx.font = '500 26px Inter, Arial, sans-serif';
  ctx.fillText('·  Cilapam Division', 175, h - 54);

  ctx.textAlign = 'right';
  ctx.font = '600 21px "IBM Plex Sans", Arial, sans-serif';
  ctx.fillStyle = 'rgba(38,56,50,0.72)';
  ctx.fillText('3D Preview · Refer to official carton', w - 58, h - 54);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
