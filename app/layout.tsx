import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AppLayout from "@/components/app-layout";
import { Toaster } from "sonner";
import { ProgressProvider } from "@/hooks/use-progress";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arduino Maker Lab",
  description: "Trilha de aprendizado Arduino para Pai e Filha",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <ProgressProvider>
          <AppLayout>{children}</AppLayout>
          <Toaster position="bottom-right" />
        </ProgressProvider>
      </body>
    </html>
  );
}
