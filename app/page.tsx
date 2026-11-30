import Image from "next/image";
import Page from "./acceuil/page";
import { Main } from "next/document";
import { Link, Menu } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Page>
      </Page>
    </main>
  );
}
