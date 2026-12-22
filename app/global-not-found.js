import "./globals.css";
import { fontVars } from "@/lib/fonts";

export const metadata = { title: "404 · Ra.Mi", robots: { index: false } };

// An unknown address has no language, so the page speaks all three.
const lines = [
  ["ru", "Такой страницы нет", "В каталог"],
  ["kk", "Мұндай бет жоқ", "Каталогқа"],
  ["en", "This page does not exist", "To the catalogue"],
];

export default function NotFound() {
  return (
    <html lang="ru" className={fontVars}>
      <body>
        <main className="nf">
          <a className="logo" href="/ru">Ra.Mi</a>
          <h1 className="disp">404</h1>
          {lines.map(([l, text, link]) => (
            <p key={l} lang={l}>{text}<a className="link" href={`/${l}/catalog`}>{link}</a></p>
          ))}
        </main>
      </body>
    </html>
  );
}
