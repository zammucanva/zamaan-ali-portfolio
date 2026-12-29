/**
 * One-page profile PDF, built in the browser. The page is drawn on a canvas so the browser
 * shapes Hindi, Farsi and Arabic text correctly, then wrapped in a minimal PDF with a
 * clickable WhatsApp link.
 */
export type ProfileContent = {
  dir: "ltr" | "rtl";
  logoUrl: string;
  name: string;
  studio: string;
  label: string;
  summary: string;
  servicesHeading: string;
  services: { title: string; items: string[] }[];
  workHeading: string;
  work: { client: string; title: string; status: string }[];
  contactHeading: string;
  contactNote: string;
  whatsappDisplay: string;
  whatsappUrl: string;
};

// A4 at 150 dpi.
const W = 1240;
const H = 1754;
const MARGIN = 84;
const RED = "#E8002D";
const INK = "#111111";
const MUTED = "#555555";
const FONT = 'Geist, "Noto Sans Devanagari", "Noto Sans Arabic", system-ui, sans-serif';

/** Keeps Latin names and numbers in their own order inside right-to-left lines. */
const isolate = (text: string) => `\u2068${text}\u2069`;

async function loadLogo(url: string): Promise<HTMLImageElement | null> {
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;
    await img.decode();
    return img;
  } catch {
    return null;
  }
}

export async function buildProfilePdf(content: ProfileContent): Promise<Blob> {
  const allText = JSON.stringify(content);
  await Promise.all(
    ["400", "600", "700"].map((weight) =>
      document.fonts.load(`${weight} 24px ${FONT}`, allText).catch(() => []),
    ),
  );
  const logo = await loadLogo(content.logoUrl);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");

  const rtl = content.dir === "rtl";
  ctx.direction = content.dir;
  ctx.textAlign = "start";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, W, 16);

  const font = (weight: number, size: number) => {
    ctx.font = `${weight} ${size}px ${FONT}`;
  };
  /** Start edge of a box that begins `offset` from the page's start margin. */
  const startX = (offset = 0) => (rtl ? W - MARGIN - offset : MARGIN + offset);

  const wrap = (text: string, maxWidth: number) => {
    const lines: string[] = [];
    let line = "";
    for (const word of text.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    return lines;
  };
  /** Draws wrapped text and returns the y of the next line. */
  const paragraph = (
    text: string,
    offset: number,
    y: number,
    maxWidth: number,
    lineHeight: number,
  ) => {
    let cursor = y;
    for (const line of wrap(text, maxWidth)) {
      ctx.fillText(line, startX(offset), cursor);
      cursor += lineHeight;
    }
    return cursor;
  };
  const heading = (text: string, y: number) => {
    ctx.fillStyle = RED;
    font(700, 22);
    ctx.fillText(text.toUpperCase(), startX(), y);
    ctx.fillRect(MARGIN, y + 16, W - MARGIN * 2, 2);
    return y + 62;
  };

  // Header: logo, name, studio.
  const logoH = 150;
  const logoW = logo ? Math.round((logo.naturalWidth / logo.naturalHeight) * logoH) : 0;
  let y = 80;
  if (logo) ctx.drawImage(logo, rtl ? W - MARGIN - logoW : MARGIN, y, logoW, logoH);
  const headOffset = logo ? logoW + 36 : 0;
  ctx.fillStyle = RED;
  font(700, 20);
  ctx.fillText(content.label.toUpperCase(), startX(headOffset), y + 30);
  ctx.fillStyle = INK;
  font(700, 68);
  ctx.fillText(isolate(content.name), startX(headOffset), y + 100);
  ctx.fillStyle = MUTED;
  font(600, 26);
  ctx.fillText(isolate(content.studio), startX(headOffset), y + 142);
  y += logoH + 62;

  ctx.fillStyle = INK;
  font(400, 27);
  y = paragraph(content.summary, 0, y, W - MARGIN * 2, 42) + 34;

  // Services: two columns.
  const gap = 48;
  const colW = (W - MARGIN * 2 - gap) / 2;
  y = heading(content.servicesHeading, y);
  for (let row = 0; row < content.services.length; row += 2) {
    let rowBottom = y;
    content.services.slice(row, row + 2).forEach((service, col) => {
      const offset = col * (colW + gap);
      ctx.fillStyle = INK;
      font(700, 27);
      let cursor = paragraph(service.title, offset, y, colW, 36) + 4;
      ctx.fillStyle = MUTED;
      font(400, 20);
      for (const item of service.items) {
        ctx.fillStyle = RED;
        ctx.fillRect(rtl ? startX(offset) - 7 : startX(offset), cursor - 11, 7, 7);
        ctx.fillStyle = MUTED;
        cursor = paragraph(item, offset + 20, cursor, colW - 20, 28) + 2;
      }
      rowBottom = Math.max(rowBottom, cursor);
    });
    y = rowBottom + 34;
  }

  // Selected work: two columns, each with its honest status.
  y = heading(content.workHeading, y + 4);
  for (let row = 0; row < content.work.length; row += 2) {
    let rowBottom = y;
    content.work.slice(row, row + 2).forEach((item, col) => {
      const offset = col * (colW + gap);
      ctx.fillStyle = MUTED;
      font(400, 19);
      let cursor = paragraph(isolate(item.client), offset, y, colW, 26);
      ctx.fillStyle = INK;
      font(700, 25);
      cursor = paragraph(isolate(item.title), offset, cursor + 6, colW, 32);
      ctx.fillStyle = RED;
      font(600, 20);
      cursor = paragraph(item.status, offset, cursor - 2, colW, 26);
      rowBottom = Math.max(rowBottom, cursor);
    });
    y = rowBottom + 22;
  }

  // Contact: WhatsApp only.
  const boxH = 170;
  const boxY = Math.max(y + 10, H - MARGIN - boxH);
  ctx.fillStyle = INK;
  ctx.fillRect(MARGIN, boxY, W - MARGIN * 2, boxH);
  ctx.fillStyle = RED;
  ctx.fillRect(rtl ? W - MARGIN - 12 : MARGIN, boxY, 12, boxH);
  ctx.fillStyle = "#ffffff";
  font(700, 20);
  ctx.fillText(`${content.contactHeading.toUpperCase()} — WhatsApp`, startX(48), boxY + 52);
  font(700, 46);
  ctx.fillText(isolate(content.whatsappDisplay), startX(48), boxY + 108);
  ctx.fillStyle = "#cccccc";
  font(400, 20);
  ctx.fillText(isolate(content.whatsappUrl.replace("https://", "")), startX(48), boxY + 144);

  const jpeg = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not render the page"))),
      "image/jpeg",
      0.93,
    ),
  );
  return imagePagePdf(new Uint8Array(await jpeg.arrayBuffer()), {
    url: content.whatsappUrl,
    // Link area in canvas pixels: the whole contact box.
    x: MARGIN,
    y: boxY,
    width: W - MARGIN * 2,
    height: boxH,
  });
}

/** Wraps one full-page JPEG in an A4 PDF with a single link area. */
function imagePagePdf(
  jpeg: Uint8Array,
  link: { url: string; x: number; y: number; width: number; height: number },
): Blob {
  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const sx = PAGE_W / W;
  const sy = PAGE_H / H;
  const rect = [
    link.x * sx,
    PAGE_H - (link.y + link.height) * sy,
    (link.x + link.width) * sx,
    PAGE_H - link.y * sy,
  ]
    .map((n) => n.toFixed(2))
    .join(" ");
  const stream = `q ${PAGE_W} 0 0 ${PAGE_H} 0 0 cm /Im0 Do Q`;
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (part: string | Uint8Array) => {
    const bytes = typeof part === "string" ? encoder.encode(part) : part;
    chunks.push(bytes);
    length += bytes.length;
  };
  const object = (id: number, body: string, data?: Uint8Array) => {
    offsets[id] = length;
    push(`${id} 0 obj\n${body}\n`);
    if (data) {
      push("stream\n");
      push(data);
      push("\nendstream\n");
    }
    push("endobj\n");
  };

  push("%PDF-1.4\n");
  object(1, "<< /Type /Catalog /Pages 2 0 R >>");
  object(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  object(
    3,
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>`,
  );
  object(
    4,
    `<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`,
    jpeg,
  );
  object(5, `<< /Length ${stream.length} >>`, encoder.encode(stream));
  object(
    6,
    `<< /Type /Annot /Subtype /Link /Rect [${rect}] /Border [0 0 0] /A << /S /URI /URI (${link.url}) >> >>`,
  );
  const xref = length;
  push(`xref\n0 7\n0000000000 65535 f \n`);
  for (let id = 1; id <= 6; id += 1) {
    push(`${String(offsets[id] ?? 0).padStart(10, "0")} 00000 n \n`);
  }
  push(`trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks as BlobPart[], { type: "application/pdf" });
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Saves the file; on phones that can share files, opens the share sheet ("Save to Files"). */
export async function deliverFile(blob: Blob, filename: string) {
  const file = new File([blob], filename, { type: blob.type });
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}
