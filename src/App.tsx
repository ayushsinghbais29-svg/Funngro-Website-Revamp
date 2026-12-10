import {MotionConfig} from 'motion/react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {RouterProvider, useRouter} from './lib/router';
import {Home} from './pages/Home';
import {HowItWorks} from './pages/HowItWorks';

function PageShell() {
  const {route} = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#047857] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {route === '/how-it-works' ? <HowItWorks /> : <Home />}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <PageShell />
      </RouterProvider>
    </MotionConfig>
  );
}
