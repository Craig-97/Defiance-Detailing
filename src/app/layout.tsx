import { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import localFont from 'next/font/local';
import { Footer, Header, MobileCallBar, SkipLink } from '~/components/layout';
import { MotionProvider } from '~/components/providers';
import { JsonLd } from '~/components/ui';
import { ALLOW_INDEXING, SITE } from '~/content';
import { localBusinessJsonLd, websiteJsonLd } from '~/lib/seo';
import '~/styles/index.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

/* Saira Expanded: the wide display face, upright for labels and heavy italic for headlines.
 * The .ttf copies beside them are for the share image, which can't read WOFF2. */
const saira = localFont({
  src: [
    { path: '../assets/fonts/saira-expanded-600.woff2', weight: '600', style: 'normal' },
    { path: '../assets/fonts/saira-expanded-800-italic.woff2', weight: '800', style: 'italic' }
  ],
  variable: '--font-saira',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  // Until launch, nothing is indexed (pages without buildMetadata, such as the 404, included)
  ...(ALLOW_INDEXING ? {} : { robots: { index: false, follow: true } }),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  formatDetection: { telephone: false }
};

export const viewport: Viewport = {
  themeColor: '#060607',
  colorScheme: 'dark'
};

const RootLayout = ({ children }: LayoutProps<'/'>) => (
  // data-scroll-behavior: page changes jump to the top; only in-page anchor links scroll smoothly
  <html
    lang="en-GB"
    data-scroll-behavior="smooth"
    className={`${inter.variable} ${saira.variable}`}>
    <body className="flex min-h-svh flex-col">
      <JsonLd data={[localBusinessJsonLd(), websiteJsonLd()]} />
      <MotionProvider>
        <SkipLink />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
      </MotionProvider>
    </body>
  </html>
);

export default RootLayout;
