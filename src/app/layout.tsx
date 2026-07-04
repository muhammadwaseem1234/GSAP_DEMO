import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/providers/Providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'AI Automation Agency India | Airbil',
  description:
    'Airbil is an AI automation and development agency based in Chennai, India. We build AI automation systems, multi-agent AI, voice AI agents, and custom software for businesses globally. Get a free consultation.',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'AI Automation Agency India | Airbil',
    description:
      'Airbil is an AI automation and development agency based in Chennai, India. We build AI automation systems, multi-agent AI workflows, voice AI agents, and custom software platforms.',
    url: 'https://www.airbil.co',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Automation Agency India | Airbil',
    description:
      'Airbil is an AI automation and development agency based in Chennai, India — AI automation systems, multi-agent AI, voice AI agents, and custom software.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');if(s==='dark'||(s===null&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="overflow-x-hidden">
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
