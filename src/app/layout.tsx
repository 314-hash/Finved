import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Finved — Find. Understand. Invest in what’s growing.',
  description: 'Finved combines OpenBB multi-asset terminal data, xnews real-time Bloomberg headlines, AI growth scoring (0–100), and GrowthProof blockchain provenance into one platform.',
  keywords: ['Finved', 'OpenBB Terminal', 'xnews Bloomberg', 'AI Investment Research', 'Company Growth Intelligence', 'GrowthProof'],
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#060913] text-slate-100 min-h-screen flex flex-col antialiased selection:bg-blue-600 selection:text-white">
        <Navbar />
        <div className="flex-1 flex w-full">
          <Sidebar />
          <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
