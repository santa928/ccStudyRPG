import type { Metadata } from "next";
import "./globals.css";

const repository = process.env.GITHUB_REPOSITORY?.split("/") ?? [];
const githubOwner = repository[0];
const githubRepository = repository[1];
const githubPagesBasePath = process.env.GITHUB_PAGES === "true" && githubRepository ? `/${githubRepository}` : "";
const siteUrl =
  process.env.GITHUB_PAGES === "true" && githubOwner && githubRepository
    ? `https://${githubOwner}.github.io`
    : "http://localhost:3000";

export const metadata: Metadata = {
  title: "Claude Code Neon Quest",
  description: "Claude Codeを安全に学ぶ完全無料のドット絵学習RPG",
  metadataBase: new URL(siteUrl),
  icons: {
    icon: `${githubPagesBasePath}/favicon.svg`
  },
  openGraph: {
    title: "Claude Code Neon Quest",
    description: "Claude Codeを安全に学ぶ完全無料のドット絵学習RPG",
    images: [`${githubPagesBasePath}/assets/og.png`]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
