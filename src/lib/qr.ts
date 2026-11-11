import QRCode from "qrcode";

/* ========================================================================
   QR code → SVG path (server-side only)
   ========================================================================
   Builds the QR at render time on the server and returns a single SVG
   path, so the qrcode library never ships to the browser. Draw it with
   <svg viewBox={`0 0 ${size} ${size}`}><path d={path} /></svg>.
   ======================================================================== */

export interface QrSvg {
  /** One "M x y h1 v1 h-1 z" square per dark module */
  path: string;
  /** Modules per side (viewBox size) */
  size: number;
}

export function qrSvg(text: string): QrSvg {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: "M" });
  const { size, data } = modules;

  let path = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (data[y * size + x]) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return { path, size };
}
