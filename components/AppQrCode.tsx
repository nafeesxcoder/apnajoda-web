import QRCode from "qrcode";

// QR code for the app's store link. It is drawn to SVG at build time, so the page ships no QR library.
export default async function AppQrCode({ url }: { url: string }) {
  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 1,
    color: { dark: "#1c1a21", light: "#FFFFFF" },
  });

  return <div className="footer-qr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
