interface Cookie {
  domain: null | string;
  expires: number;
  name: string;
  path: string;
  sameSite: string;
  secure: boolean;
  value: string;
}

interface CookieStore {
  get: (string: string | {
    name: string;
    url?: string;
  }) => Promise<Cookie>;
  getAll: () => Promise<Cookie[]>;
  delete: (string: string | {
    name: string;
    url?: string;
    path?: string;
  }) => void;
}

interface Window {
  cookieStore: CookieStore;
  __wxjs_environment: string;
  savedPrompt: Event;
  serviceWorker: ServiceWorkerRegistration;
}

interface Navigator {
  standalone: boolean;
}

declare const cookieStore: CookieStore
declare const VITE_GIT_HASH: string
declare const VITE_GIT_DATE: string
declare const VITE_BUILD_DATE: string
declare const VITE_APP_VERSION: string
