import { encodeQR, qrToPath } from "@/lib/qr";

interface QRCodeProps {
  value: string;
  size?: number;
  title?: string;
  /** Module colour. Keep dark-on-light for reliable scanning. */
  color?: string;
}

/** Server component: the QR matrix is computed at build time and shipped as plain SVG. */
export default function QRCode({ value, size = 200, title = "QR code", color = "#2B0914" }: QRCodeProps) {
  const qr = encodeQR(value);
  const quiet = 4; // full 4-module quiet zone required by the QR spec, built into the SVG
  const dim = qr.size + quiet * 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${dim} ${dim}`}
      role="img"
      aria-label={title}
      shapeRendering="crispEdges"
    >
      <rect width={dim} height={dim} fill="#FFFFFF" />
      <path d={qrToPath(qr, quiet)} fill={color} />
    </svg>
  );
}
