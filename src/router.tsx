import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import { playClickSound } from './sound';

interface RouterContextValue {
  path: string;
  isTransitioning: boolean;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  isTransitioning: false,
  navigate: () => {},
});

// Support both root domains (Vercel / localhost / AI Studio) and GitHub Pages subpath (/nweb)
function detectBasePrefix(): string {
  if (typeof window === 'undefined') return '';
  const { hostname, pathname } = window.location;
  if (hostname.endsWith('github.io')) {
    const firstSeg = pathname.split('/').filter(Boolean)[0];
    if (
      firstSeg &&
      !['work', 'services', 'about'].includes(firstSeg)
    ) {
      return `/${firstSeg}`;
    }
  }
  return '';
}

function normalizeRoute(rawPathname: string, basePrefix: string): string {
  let clean = rawPathname || '/';
  if (basePrefix && clean.startsWith(basePrefix)) {
    clean = clean.slice(basePrefix.length) || '/';
  }
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  return clean;
}

export const RouterProvider: React.FC<{
  soundEnabled: boolean;
  children: React.ReactNode;
}> = ({ soundEnabled, children }) => {
  const basePrefixRef = useRef<string>(detectBasePrefix());
  const [path, setPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizeRoute(window.location.pathname, basePrefixRef.current);
  });
  const [wipePhase, setWipePhase] = useState<'idle' | 'in' | 'out'>('idle');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const onPopState = () => {
      const next = normalizeRoute(window.location.pathname, basePrefixRef.current);
      setPath(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      clearTimers();
    };
  }, []);

  const navigate = useCallback(
    (to: string) => {
      const target = normalizeRoute(to, '');
      if (target === path) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      playClickSound(soundEnabled, 660, 0.03);
      clearTimers();
      setWipePhase('in');

      // 0.45s pixel-wipe transition: cover (0..210ms), swap route + scroll top, reveal (210..450ms)
      const swapTimer = window.setTimeout(() => {
        const fullUrl = `${basePrefixRef.current}${target}`;
        try {
          window.history.pushState({}, '', fullUrl);
        } catch {
          // Ignore sandboxed History pushState restrictions if any
        }
        setPath(target);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setWipePhase('out');
      }, 210);

      const doneTimer = window.setTimeout(() => {
        setWipePhase('idle');
      }, 450);

      timersRef.current = [swapTimer, doneTimer];
    },
    [path, soundEnabled]
  );

  return (
    <RouterContext.Provider
      value={{ path, isTransitioning: wipePhase !== 'idle', navigate }}
    >
      {children}
      {/* 0.45s Pixel-Wipe Route Transition Curtain */}
      <div
        className={`tlp-route-wipe ${
          wipePhase === 'in'
            ? 'is-in'
            : wipePhase === 'out'
              ? 'is-out'
              : ''
        }`}
        aria-hidden="true"
      >
        <span className="tlp-route-wipe-pixel" />
      </div>
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();
  const basePrefix = detectBasePrefix();
  const href = `${basePrefix}${to.startsWith('/') ? to : `/${to}`}`;

  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          e.button !== 0
        ) {
          return;
        }
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
};
