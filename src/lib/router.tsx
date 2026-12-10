import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {PAGE_METADATA} from '../data/content';

export type AppRoute = '/' | '/how-it-works';

interface RouterContextValue {
  route: AppRoute;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: '/',
  navigate: () => {},
});

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/how-it-works') {
    return '/how-it-works';
  }
  return '/';
}

function updateSeoTags(route: AppRoute) {
  const meta = route === '/how-it-works' ? PAGE_METADATA.howItWorks : PAGE_METADATA.home;
  document.title = meta.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) {
      el.content = content;
    }
  };

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);

  const currentUrl = `${window.location.origin}${meta.path}`;
  setMetaContent('meta[property="og:url"]', currentUrl);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = currentUrl;
  }
}

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [route, setRoute] = useState<AppRoute>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    updateSeoTags(route);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#');
    const targetRoute = normalizePath(rawPath || '/');
    const targetUrl = hash ? `${targetRoute}#${hash}` : targetRoute;

    if (window.location.pathname !== targetRoute || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }

    setRoute(targetRoute);

    window.setTimeout(() => {
      if (hash) {
        const targetEl = document.getElementById(hash);
        if (targetEl) {
          targetEl.scrollIntoView({behavior: 'smooth', block: 'start'});
          return;
        }
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }, 30);
  }, []);

  return <RouterContext.Provider value={{route, navigate}}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  ref?: React.Ref<HTMLAnchorElement>;
  children: React.ReactNode;
}

export function AppLink({to, onClick, ref, children, ...rest}: AppLinkProps) {
  const {navigate} = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    event.preventDefault();
    onClick?.(event);
    navigate(to);
  };

  return (
    <a ref={ref} href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
