import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withErrorBoundaryProps, UNSAFE_withComponentProps, Outlet, useNavigate, useLocation, Meta, Links, ScrollRestoration, Scripts, useRouteError, useAsyncError } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { useButton } from "@react-aria/button";
import { useEffect, useState, Component, useCallback, useRef } from "react";
import { f as fetchWithHeaders } from "./index-DhDI7VL7.js";
import { SessionProvider } from "@hono/auth-js/react";
import { serializeError } from "serialize-error";
import { toast, Toaster } from "sonner";
import { create } from "zustand";
import { useIdleTimer } from "react-idle-timer";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { X, Menu, Clock, MapPin, Phone, Train, Car, Crown, Star, Heart, Mail, MessageCircle, User, Calendar, Users, Instagram, Twitter, Facebook, ArrowLeft, Building, CreditCard, Truck, RefreshCw, ChevronRight, Shield, Eye, FileText, Lock, Award, AlertTriangle } from "lucide-react";
import fg from "fast-glob";
import "node:async_hooks";
import "node:console";
import "@auth/core";
import "@auth/core/providers/credentials";
import "@hono/auth-js";
import "@neondatabase/serverless";
import "argon2";
import "hono";
import "hono/context-storage";
import "hono/cors";
import "hono/proxy";
import "hono/request-id";
import "hono/factory";
import "@hono/node-server";
import "@hono/node-server/serve-static";
import "hono/logger";
import "ws";
import "@auth/core/jwt";
import "node:fs/promises";
import "node:path";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
    setTimeout(abort, streamTimeout + 1e3);
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
function LoadFonts() {
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("link", { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=block" }) });
}
const useSandboxStore = create((set, get) => ({
  status: "idle",
  isGenerating: false,
  hasError: false,
  setStatus: (status) => set({
    status,
    isGenerating: status === "codegen-started" || status === "codegen-generating",
    hasError: status === "codegen-error"
  }),
  startCodeGen: () => get().setStatus("codegen-started"),
  setCodeGenGenerating: () => get().setStatus("codegen-generating"),
  completeCodeGen: () => get().setStatus("codegen-complete"),
  errorCodeGen: () => get().setStatus("codegen-error"),
  stopCodeGen: () => get().setStatus("codegen-stopped"),
  resetToIdle: () => get().setStatus("idle")
}));
function HotReloadIndicator() {
  const { status: sandboxStatus } = useSandboxStore();
  useEffect(() => {
    return;
  }, []);
  useEffect(() => {
    const toastStyle = {
      padding: "16px",
      background: "#18191B",
      border: "1px solid #2C2D2F",
      color: "white",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      width: "var(--width)",
      fontSize: "13px",
      display: "flex",
      alignItems: "center",
      gap: "6px"
    };
    switch (sandboxStatus) {
      case "codegen-started":
      case "codegen-generating":
        toast.custom(
          () => /* @__PURE__ */ jsxs("div", { style: { ...toastStyle, padding: "10px" }, children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: "https://www.create.xyz/images/project-revision-button-building-loading-state-white.gif",
                alt: "loading",
                className: "w-8 h-8"
              }
            ),
            /* @__PURE__ */ jsx("span", { children: "Updating" })
          ] }),
          {
            id: "sandbox-codegen",
            duration: 3e3
          }
        );
        break;
      case "codegen-complete":
        toast.custom(
          () => /* @__PURE__ */ jsxs("div", { style: toastStyle, children: [
            /* @__PURE__ */ jsxs(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 20 20",
                fill: "currentColor",
                height: "20",
                width: "20",
                children: [
                  /* @__PURE__ */ jsx("title", { children: "Success" }),
                  /* @__PURE__ */ jsx(
                    "path",
                    {
                      fillRule: "evenodd",
                      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
                      clipRule: "evenodd"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsx("span", { children: "Updated successfully" })
          ] }),
          {
            id: "sandbox-codegen",
            duration: 3e3
          }
        );
        break;
      case "codegen-error":
        toast.custom(
          () => /* @__PURE__ */ jsxs("div", { style: toastStyle, children: [
            /* @__PURE__ */ jsxs(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                height: "20",
                width: "20",
                children: [
                  /* @__PURE__ */ jsx("title", { children: "Error" }),
                  /* @__PURE__ */ jsx(
                    "path",
                    {
                      fillRule: "evenodd",
                      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
                      clipRule: "evenodd"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsx("span", { children: "Update failed" })
          ] }),
          {
            id: "sandbox-codegen",
            duration: 5e3
          }
        );
        break;
    }
    return () => {
    };
  }, [sandboxStatus]);
  return null;
}
function useDevServerHeartbeat() {
  useIdleTimer({
    throttle: 6e4 * 3,
    timeout: 6e4,
    onAction: () => {
      fetch("/", {
        method: "GET"
      }).catch((error) => {
      });
    }
  });
}
const links = () => [];
if (globalThis.window && globalThis.window !== void 0) {
  globalThis.window.fetch = fetchWithHeaders;
}
function SharedErrorBoundary({
  isOpen,
  children
}) {
  return /* @__PURE__ */ jsx("div", {
    className: `fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ease-out ${isOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`,
    children: /* @__PURE__ */ jsx("div", {
      className: "bg-[#18191B] text-[#F2F2F2] rounded-lg p-4 max-w-md w-full mx-4 shadow-lg",
      children: /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-3",
        children: [/* @__PURE__ */ jsx("div", {
          className: "flex-shrink-0",
          children: /* @__PURE__ */ jsx("div", {
            className: "w-8 h-8 bg-[#F2F2F2] rounded-full flex items-center justify-center",
            children: /* @__PURE__ */ jsx("span", {
              className: "text-black text-[1.125rem] leading-none",
              children: "⚠"
            })
          })
        }), /* @__PURE__ */ jsxs("div", {
          className: "flex flex-col gap-2 flex-1",
          children: [/* @__PURE__ */ jsxs("div", {
            className: "flex flex-col gap-1",
            children: [/* @__PURE__ */ jsx("p", {
              className: "font-light text-[#F2F2F2] text-sm",
              children: "App Error Detected"
            }), /* @__PURE__ */ jsx("p", {
              className: "text-[#959697] text-sm font-light",
              children: "It looks like an error occurred while trying to use your app."
            })]
          }), children]
        })]
      })
    })
  });
}
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2({
  error
}) {
  return /* @__PURE__ */ jsx(SharedErrorBoundary, {
    isOpen: true
  });
});
function InternalErrorBoundary({
  error: errorArg
}) {
  const routeError = useRouteError();
  const asyncError = useAsyncError();
  const error = errorArg ?? asyncError ?? routeError;
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const animateTimer = setTimeout(() => setIsOpen(true), 100);
    return () => clearTimeout(animateTimer);
  }, []);
  const {
    buttonProps: showLogsButtonProps
  } = useButton({
    onPress: useCallback(() => {
      window.parent.postMessage({
        type: "sandbox:web:show-logs"
      }, "*");
    }, [])
  }, useRef(null));
  const {
    buttonProps: fixButtonProps
  } = useButton({
    onPress: useCallback(() => {
      window.parent.postMessage({
        type: "sandbox:web:fix",
        error: serializeError(error)
      }, "*");
      setIsOpen(false);
    }, [error]),
    isDisabled: !error
  }, useRef(null));
  const {
    buttonProps: copyButtonProps
  } = useButton({
    onPress: useCallback(() => {
      navigator.clipboard.writeText(JSON.stringify(serializeError(error)));
    }, [error])
  }, useRef(null));
  function isInIframe() {
    try {
      return window.parent !== window;
    } catch {
      return true;
    }
  }
  return /* @__PURE__ */ jsx(SharedErrorBoundary, {
    isOpen,
    children: isInIframe() ? /* @__PURE__ */ jsxs("div", {
      className: "flex gap-2",
      children: [!!error && /* @__PURE__ */ jsx("button", {
        className: "flex flex-row items-center justify-center gap-[4px] outline-none transition-colors rounded-[8px] border-[1px] bg-[#f9f9f9] hover:bg-[#dbdbdb] active:bg-[#c4c4c4] border-[#c4c4c4] text-[#18191B] text-sm px-[8px] py-[4px] cursor-pointer",
        type: "button",
        ...fixButtonProps,
        children: "Try to fix"
      }), /* @__PURE__ */ jsx("button", {
        className: "flex flex-row items-center justify-center gap-[4px] outline-none transition-colors rounded-[8px] border-[1px] bg-[#2C2D2F] hover:bg-[#414243] active:bg-[#555658] border-[#414243] text-white text-sm px-[8px] py-[4px]",
        type: "button",
        ...showLogsButtonProps,
        children: "Show logs"
      })]
    }) : /* @__PURE__ */ jsx("button", {
      className: "flex flex-row items-center justify-center gap-[4px] outline-none transition-colors rounded-[8px] border-[1px] bg-[#2C2D2F] hover:bg-[#414243] active:bg-[#555658] border-[#414243] text-white text-sm px-[8px] py-[4px] w-fit",
      type: "button",
      ...copyButtonProps,
      children: "Copy error"
    })
  });
}
class ErrorBoundaryWrapper extends Component {
  state = {
    hasError: false,
    error: null
  };
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error
    };
  }
  componentDidCatch(error, info) {
    console.error(error, info);
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsx(InternalErrorBoundary, {
        error: this.state.error,
        params: {}
      });
    }
    return this.props.children;
  }
}
function LoaderWrapper({
  loader: loader2
}) {
  return /* @__PURE__ */ jsx(Fragment, {
    children: loader2()
  });
}
const ClientOnly = ({
  loader: loader2
}) => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);
  if (!isMounted) return null;
  return /* @__PURE__ */ jsx(ErrorBoundaryWrapper, {
    children: /* @__PURE__ */ jsx(LoaderWrapper, {
      loader: loader2
    })
  });
};
function useHmrConnection() {
  const [connected, setConnected] = useState(() => false);
  useEffect(() => {
    return;
  }, []);
  return connected;
}
const healthyResponseType = "sandbox:web:healthcheck:response";
const useHandshakeParent = () => {
  const isHmrConnected = useHmrConnection();
  useEffect(() => {
    const healthyResponse = {
      type: healthyResponseType,
      healthy: isHmrConnected
    };
    const handleMessage = (event) => {
      if (event.data.type === "sandbox:web:healthcheck") {
        window.parent.postMessage(healthyResponse, "*");
      }
    };
    window.addEventListener("message", handleMessage);
    window.parent.postMessage(healthyResponse, "*");
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [isHmrConnected]);
};
const useCodeGen = () => {
  const {
    startCodeGen,
    setCodeGenGenerating,
    completeCodeGen,
    errorCodeGen,
    stopCodeGen
  } = useSandboxStore();
  useEffect(() => {
    const handleMessage = (event) => {
      const {
        type
      } = event.data;
      switch (type) {
        case "sandbox:web:codegen:started":
          startCodeGen();
          break;
        case "sandbox:web:codegen:generating":
          setCodeGenGenerating();
          break;
        case "sandbox:web:codegen:complete":
          completeCodeGen();
          break;
        case "sandbox:web:codegen:error":
          errorCodeGen();
          break;
        case "sandbox:web:codegen:stopped":
          stopCodeGen();
          break;
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [startCodeGen, setCodeGenGenerating, completeCodeGen, errorCodeGen, stopCodeGen]);
};
const useRefresh = () => {
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.type === "sandbox:web:refresh:request") {
        setTimeout(() => {
          window.location.reload();
        }, 1e3);
        window.parent.postMessage({
          type: "sandbox:web:refresh:complete"
        }, "*");
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);
};
function Layout({
  children
}) {
  useHandshakeParent();
  useCodeGen();
  useRefresh();
  useDevServerHeartbeat();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location?.pathname;
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.type === "sandbox:navigation") {
        navigate(event.data.pathname);
      }
    };
    window.addEventListener("message", handleMessage);
    window.parent.postMessage({
      type: "sandbox:web:ready"
    }, "*");
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [navigate]);
  useEffect(() => {
    if (pathname) {
      window.parent.postMessage({
        type: "sandbox:web:navigation",
        pathname
      }, "*");
    }
  }, [pathname]);
  return /* @__PURE__ */ jsxs("html", {
    lang: "ja",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {}), /* @__PURE__ */ jsx("script", {
        type: "module",
        src: "/src/__create/dev-error-overlay.js"
      }), /* @__PURE__ */ jsx("link", {
        rel: "icon",
        href: "/src/__create/favicon.png"
      }), /* @__PURE__ */ jsx(LoadFonts, {}), /* @__PURE__ */ jsx("meta", {
        name: "theme-color",
        content: "#d4af37"
      }), /* @__PURE__ */ jsx("meta", {
        name: "author",
        content: "MASQUERADE"
      }), /* @__PURE__ */ jsx("meta", {
        name: "geo.region",
        content: "JP-17"
      }), /* @__PURE__ */ jsx("meta", {
        name: "geo.placename",
        content: "小松市"
      }), /* @__PURE__ */ jsx("meta", {
        name: "geo.position",
        content: "36.4017;136.4456"
      }), /* @__PURE__ */ jsx("meta", {
        name: "ICBM",
        content: "36.4017, 136.4456"
      }), /* @__PURE__ */ jsx("meta", {
        name: "google-site-verification",
        content: "Uku2Va3MorQPHUzZtFNuuYIy5nrxUQg3WgzzERqPw-s"
      }), /* @__PURE__ */ jsx("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NightClub",
            name: "MASQUERADE（マスカレード）",
            alternateName: ["マスカレード", "小松マスカレード", "マスカレード小松", "小松市マスカレード", "MASQUERADE小松", "masquerade小松市"],
            description: "小松市の上質なキャバクラ・ガールズバー。マスカレード（MASQUERADE）は厳選された女性スタッフが心のこもったおもてなしでお迎えします。",
            url: "https://masquerade.created.app",
            telephone: "0761-20-2022",
            address: {
              "@type": "PostalAddress",
              streetAddress: "小松駅徒歩8分",
              addressLocality: "小松市",
              addressRegion: "石川県",
              addressCountry: "JP"
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 36.4017,
              longitude: 136.4456
            },
            openingHours: "Mo-Sa 20:00-24:00",
            priceRange: "$$-$$$",
            servedCuisine: "Beverages",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "マスカレード料金システム",
              itemListElement: [{
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "マスカレード指名料金システム"
                }
              }]
            },
            areaServed: [{
              "@type": "Place",
              name: "小松市"
            }, {
              "@type": "Place",
              name: "加賀市"
            }, {
              "@type": "Place",
              name: "能美市"
            }, {
              "@type": "Place",
              name: "白山市"
            }, {
              "@type": "Place",
              name: "金沢市"
            }],
            amenityFeature: [{
              "@type": "LocationFeatureSpecification",
              name: "カラオケ無料"
            }, {
              "@type": "LocationFeatureSpecification",
              name: "個室完備"
            }, {
              "@type": "LocationFeatureSpecification",
              name: "駐車場あり"
            }]
          })
        }
      }), /* @__PURE__ */ jsx("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "MASQUERADE（マスカレード）",
            alternateName: ["マスカレード", "小松マスカレード", "マスカレード小松市", "MASQUERADE小松"],
            url: "https://masquerade.created.app",
            logo: "https://masquerade.created.app/logo.png",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "0761-20-2022",
              contactType: "customer service",
              availableLanguage: "Japanese"
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: "小松駅徒歩8分",
              addressLocality: "小松市",
              addressRegion: "石川県",
              addressCountry: "JP"
            },
            sameAs: ["https://masquerade.created.app"]
          })
        }
      })]
    }), /* @__PURE__ */ jsxs("body", {
      children: [/* @__PURE__ */ jsx(ClientOnly, {
        loader: () => children
      }), /* @__PURE__ */ jsx(HotReloadIndicator, {}), /* @__PURE__ */ jsx(Toaster, {
        position: "bottom-right"
      }), /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {}), /* @__PURE__ */ jsx("script", {
        src: "https://kit.fontawesome.com/2c15cc0cc7.js",
        crossOrigin: "anonymous",
        async: true
      })]
    })]
  });
}
const root = UNSAFE_withComponentProps(function App() {
  return /* @__PURE__ */ jsx(SessionProvider, {
    children: /* @__PURE__ */ jsx(Outlet, {})
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ClientOnly,
  ErrorBoundary,
  Layout,
  default: root,
  links,
  useHmrConnection
}, Symbol.toStringTag, { value: "Module" }));
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1e3 * 60 * 5,
      // 5 minutes
      cacheTime: 1e3 * 60 * 30,
      // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
});
function RootLayout({
  children
}) {
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children });
}
function Container({
  children,
  component: Component2 = "div",
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ jsx(Component2, { className: `max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 ${className}`.trim(), ...rest, children });
}
const variantClasses$1 = {
  default: "bg-black",
  gradient: "bg-gradient-to-b from-black to-[#1a1a1a]",
  gradientAlt: "bg-gradient-to-b from-[#1a1a1a] to-black"
};
function Section({
  id,
  variant = "default",
  children,
  component: Component2 = "section",
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ jsx(Component2, { id, className: `py-20 ${variantClasses$1[variant] ?? variantClasses$1.default} ${className}`.trim(), ...rest, children });
}
function SectionTitle({
  title,
  subtitle,
  align = "center",
  className = "",
  ...rest
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return /* @__PURE__ */ jsxs("div", { className: `mb-16 ${alignClass} ${className}`.trim(), ...rest, children: [
    /* @__PURE__ */ jsx("div", { className: `w-24 h-[1px] bg-[#d4af37] mb-6 ${align === "center" ? "mx-auto" : ""}` }),
    /* @__PURE__ */ jsx("h2", { className: "font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4", children: title }),
    subtitle != null && subtitle !== "" && /* @__PURE__ */ jsx("p", { className: `font-serif text-[16px] text-white/70 tracking-wide max-w-[600px] ${align === "center" ? "mx-auto" : ""}`, children: subtitle })
  ] });
}
function NavLink({
  href,
  label,
  onClick,
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ jsxs("a", { href, onClick, className: `font-serif text-[14px] text-white hover:text-[#d4af37] relative group transition-all duration-300 tracking-wider ${className}`.trim(), ...rest, children: [
    label,
    /* @__PURE__ */ jsx("span", { className: "absolute bottom-[-4px] left-0 w-0 h-[1px] bg-[#d4af37] group-hover:w-full transition-all duration-300" })
  ] });
}
const variantClasses = {
  primary: "bg-[#d4af37] text-black font-serif font-bold tracking-wider hover:bg-[#b8941f] transition-all duration-300",
  secondary: "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/40 font-serif font-semibold tracking-wider hover:bg-[#d4af37]/20 transition-all duration-300",
  outlined: "bg-transparent border border-[#d4af37] text-[#d4af37] font-serif font-semibold tracking-wider hover:bg-[#d4af37]/10 transition-all duration-300"
};
function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ jsx("button", { type: "button", className: `inline-flex items-center justify-center px-10 py-4 text-[14px] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant] ?? variantClasses.primary} ${className}`.trim(), ...rest, children });
}
function FeatureCard({
  icon,
  title,
  description,
  children,
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ jsxs("div", { className: `text-center ${className}`.trim(), ...rest, children: [
    icon != null && /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-4", children: icon }),
    title != null && title !== "" && /* @__PURE__ */ jsx("h4", { className: "font-serif text-[18px] text-[#d4af37] tracking-wider mb-3", children: title }),
    description != null && description !== "" && /* @__PURE__ */ jsx("p", { className: "font-serif text-[14px] text-white/80 leading-[1.6] tracking-wide", children: description }),
    children
  ] });
}
const NAV_ITEMS = [{
  href: "#",
  label: "HOME"
}, {
  href: "#concept",
  label: "CONCEPT"
}, {
  href: "#system",
  label: "SYSTEM"
}, {
  href: "#access",
  label: "ACCESS"
}, {
  href: "#recruit",
  label: "RECRUIT"
}];
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 bg-black backdrop-blur-md border-b border-[#d4af37]/20", children: [
    /* @__PURE__ */ jsx(Container, { children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center h-[80px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-shrink-0", children: [
        /* @__PURE__ */ jsx("div", { className: "font-serif font-bold text-[24px] text-[#d4af37] tracking-wider", children: "MASQUERADE" }),
        /* @__PURE__ */ jsx("div", { className: "text-[10px] text-white/60 tracking-[0.2em] mt-1", children: "KOMATSU" })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "hidden lg:flex space-x-12", children: NAV_ITEMS.map((item) => /* @__PURE__ */ jsx(NavLink, { href: item.href, label: item.label }, item.href + item.label)) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-6", children: [
        /* @__PURE__ */ jsxs("div", { className: `${mobileMenuOpen ? "hidden" : "hidden md:block"}`, children: [
          /* @__PURE__ */ jsx("div", { className: "text-[#d4af37] text-[12px] font-serif", children: "RESERVATION" }),
          /* @__PURE__ */ jsx("div", { className: "text-white text-[18px] font-bold", children: "0761-20-2022" })
        ] }),
        /* @__PURE__ */ jsx("button", { onClick: () => setMobileMenuOpen(!mobileMenuOpen), className: "lg:hidden p-2 hover:bg-white/5 rounded-lg transition-all duration-200", children: mobileMenuOpen ? /* @__PURE__ */ jsx(X, { size: 24, className: "text-[#d4af37]" }) : /* @__PURE__ */ jsx(Menu, { size: 24, className: "text-[#d4af37]" }) })
      ] })
    ] }) }),
    mobileMenuOpen && /* @__PURE__ */ jsx("div", { className: "lg:hidden absolute top-full left-0 w-full bg-black/98 backdrop-blur-md border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx(Container, { className: "py-8", children: /* @__PURE__ */ jsxs("nav", { className: "flex flex-col space-y-6", children: [
      NAV_ITEMS.map((item) => /* @__PURE__ */ jsx(NavLink, { href: item.href, label: item.label, className: "text-[16px]" }, item.href + item.label)),
      /* @__PURE__ */ jsxs("div", { className: "pt-4 border-t border-[#d4af37]/20", children: [
        /* @__PURE__ */ jsx("div", { className: "text-[#d4af37] text-[12px] font-serif", children: "RESERVATION" }),
        /* @__PURE__ */ jsx("div", { className: "text-white text-[18px] font-bold", children: "0761-20-2022" })
      ] })
    ] }) }) })
  ] });
}
function HeroSection() {
  const backgroundImages = [{
    url: "https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "店内の雰囲気"
  }, {
    url: "https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "VIPルーム"
  }, {
    url: "https://images.pexels.com/photos/274192/pexels-photo-274192.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "バーカウンター"
  }, {
    url: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "店舗外観"
  }];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1);
    }, 5e3);
    return () => clearInterval(interval);
  }, [backgroundImages.length]);
  return /* @__PURE__ */ jsxs("section", { className: "relative h-screen flex items-center overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
      backgroundImages.map((image, index) => /* @__PURE__ */ jsx("div", { className: `absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? "opacity-100" : "opacity-0"}`, children: /* @__PURE__ */ jsx("img", { src: image.url, alt: image.alt, className: "w-full h-full object-cover" }) }, index)),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-black/70" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute top-1/3 right-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl animate-pulse" }),
    /* @__PURE__ */ jsx(Container, { className: "relative w-full", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[600px] text-center mx-auto", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("div", { className: "w-32 h-32 mx-auto mb-6 relative", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 border-2 border-[#d4af37] rounded-full animate-pulse" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-2 border border-[#d4af37]/50 rounded-full" }),
        /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center h-full", children: /* @__PURE__ */ jsx("div", { className: "font-serif text-[20px] text-[#d4af37] font-bold", children: "M" }) })
      ] }) }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif font-bold text-white leading-[1.1] mb-8", children: /* @__PURE__ */ jsx("span", { className: "block text-[clamp(28px,6vw,60px)] tracking-wider", children: "MASQUERADE" }) }),
      /* @__PURE__ */ jsxs("div", { className: "mb-8", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-[1px] bg-[#d4af37] mb-6 mx-auto" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[18px] lg:text-[20px] text-white leading-[1.8] tracking-wide mb-4", children: "小松の夜を彩る上質な時間" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] lg:text-[18px] text-white/90 leading-[1.8] tracking-wide", children: "大人だけの特別な空間で過ごす、至福のひととき" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 max-w-[500px] mx-auto", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-2", children: [
          /* @__PURE__ */ jsx(Clock, { size: 20, className: "text-[#d4af37]" }),
          /* @__PURE__ */ jsx("div", { className: "text-[#d4af37] text-[12px] font-serif tracking-wider", children: "OPEN" }),
          /* @__PURE__ */ jsx("div", { className: "text-white text-[14px]", children: "20:00 - 0:00" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-2", children: [
          /* @__PURE__ */ jsx(MapPin, { size: 20, className: "text-[#d4af37]" }),
          /* @__PURE__ */ jsx("div", { className: "text-[#d4af37] text-[12px] font-serif tracking-wider", children: "LOCATION" }),
          /* @__PURE__ */ jsx("div", { className: "text-white text-[14px]", children: "小松市" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-2", children: [
          /* @__PURE__ */ jsx(Phone, { size: 20, className: "text-[#d4af37]" }),
          /* @__PURE__ */ jsx("div", { className: "text-[#d4af37] text-[12px] font-serif tracking-wider", children: "TEL" }),
          /* @__PURE__ */ jsx("div", { className: "text-white text-[14px]", children: "0761-20-2022" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
        /* @__PURE__ */ jsx("a", { href: "tel:0761-20-2022", className: "inline-flex no-underline", children: /* @__PURE__ */ jsxs(Button, { variant: "primary", className: "shadow-lg", children: [
          /* @__PURE__ */ jsx(Phone, { size: 18, className: "mr-3" }),
          "ご予約・お問い合わせ"
        ] }) }),
        /* @__PURE__ */ jsx("a", { href: "#access", className: "inline-flex no-underline", children: /* @__PURE__ */ jsx(Button, { variant: "outlined", children: "アクセス情報" }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-8 pt-6 border-t border-white/20", children: /* @__PURE__ */ jsx("p", { className: "text-white/60 text-[12px] font-serif tracking-wide", children: "※ 20歳未満の方のご利用はお断りしております" }) })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "absolute bottom-8 left-1/2 transform -translate-x-1/2", children: [
      /* @__PURE__ */ jsx("div", { className: "text-white/60 text-[12px] font-serif tracking-wider mb-2", children: "scroll" }),
      /* @__PURE__ */ jsx("div", { className: "w-[1px] h-12 bg-[#d4af37] animate-pulse" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 right-8 flex space-x-2", children: backgroundImages.map((_, index) => /* @__PURE__ */ jsx("button", { onClick: () => setCurrentImageIndex(index), className: `w-2 h-2 rounded-full transition-all duration-300 ${index === currentImageIndex ? "bg-[#d4af37] scale-125" : "bg-white/30 hover:bg-white/50"}` }, index)) }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" })
  ] });
}
const FEATURE_ITEMS = [{
  title: "駅近立地",
  description: "小松駅徒歩8分、新幹線・ホテルからのアクセス抜群の好立地",
  icon: /* @__PURE__ */ jsx("div", { className: "w-8 h-8 bg-[#d4af37] rounded-full" })
}, {
  title: "心のこもったサービス",
  description: "厳選された女性スタッフが、お客様一人ひとりに寄り添った丁寧なおもてなしを提供いたします。会話を楽しみながら、特別な時間をお約束します。",
  icon: /* @__PURE__ */ jsx("div", { className: "w-8 h-8 bg-[#d4af37] rounded-full" })
}, {
  title: "カラオケ無料",
  description: "北陸エリアでも珍しいカラオケを無料でご提供し、楽しいひとときを演出",
  icon: /* @__PURE__ */ jsx("div", { className: "w-8 h-8 bg-[#d4af37] rounded-full" })
}];
function ConceptSection() {
  return /* @__PURE__ */ jsx(Section, { id: "concept", variant: "gradient", children: /* @__PURE__ */ jsxs(Container, { children: [
    /* @__PURE__ */ jsx(SectionTitle, { title: "CONCEPT", subtitle: "小松市で上質な夜をお過ごしいただく、大人の時間を彩るおもてなし" }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-4", children: "洗練された空間" }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/90 leading-[1.8] tracking-wide", children: "小松駅前の好立地で、新幹線やホテルからのアクセスも良好。石川県小松市のキャバクラ・ガールズバーとして、上質な家具と照明が織りなす洗練されたインテリアで、心安らぐひとときをお過ごしいただけます。" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-4", children: "心のこもったサービス" }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/90 leading-[1.8] tracking-wide", children: "小松市のクラブ・ラウンジの中でも特に厳選された女性スタッフが、お客様一人ひとりに寄り添った丁寧なおもてなしを提供いたします。会話を楽しみながら、特別な時間をお約束します。" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-4", children: "プライベートな空間" }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/90 leading-[1.8] tracking-wide", children: "小松エリアのスナック・夜店とは一線を画すプライバシーを重視した空間設計で、大切なお客様に安心してお過ごしいただける落ち着いた環境をご用意しております。" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden", children: [
          /* @__PURE__ */ jsx("img", { src: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "小松市キャバクラ MASQUERADE 店内の雰囲気", className: "w-full h-[300px] object-cover rounded-sm" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden", children: [
          /* @__PURE__ */ jsx("img", { src: "https://images.pexels.com/photos/274192/pexels-photo-274192.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "小松ガールズバー MASQUERADE バーカウンター", className: "w-full h-[200px] object-cover rounded-sm" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: FEATURE_ITEMS.map((item) => /* @__PURE__ */ jsx(FeatureCard, { icon: item.icon, title: item.title, description: item.description }, item.title)) })
  ] }) });
}
const SET_CHARGES = [{
  label: "1名様",
  price: "¥5,000",
  badge: null
}, {
  label: "2名様",
  price: "¥4,000",
  badge: null
}, {
  label: "3～4名様",
  price: "¥3,000",
  badge: "団体様割引"
}, {
  label: "5名様以上",
  price: "¥2,000",
  badge: "団体様割引"
}];
const GUEST_DRINKS = [{
  name: "飲み放題",
  detail: "生ビール・ハイボール・焼酎・水割り・サワー類",
  highlight: true
}, {
  name: "シャンパン（ボトル）",
  price: "¥15,000〜",
  highlight: false
}, {
  name: "ワイン（ボトル）",
  price: "¥8,000〜",
  highlight: false
}];
const LADY_DRINKS = [{
  name: "ソフトドリンク",
  price: "¥1,000"
}, {
  name: "ビール・サワー",
  price: "¥1,500"
}, {
  name: "カクテル",
  price: "¥2,000"
}, {
  name: "シャンパン（グラス）",
  price: "¥3,000"
}, {
  name: "同伴出勤",
  price: "¥5,000"
}];
const NOTICES = ["・表示価格は全て税込みです", "・お支払いは現金・クレジットカードをご利用いただけます", "・ご予約のキャンセルは当日18時までにご連絡ください", "・20歳未満の方のご入店はお断りしております", "・ご同伴の女性のお客様は入場料無料です"];
function SystemSection() {
  return /* @__PURE__ */ jsx(Section, { id: "system", variant: "gradientAlt", children: /* @__PURE__ */ jsxs(Container, { children: [
    /* @__PURE__ */ jsx(SectionTitle, { title: "SYSTEM", subtitle: "明確な料金システムで、安心してお楽しみいただけます" }),
    /* @__PURE__ */ jsx("div", { className: "text-center mb-16", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/10 border border-[#d4af37]/30 p-8 max-w-[800px] mx-auto", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-4", children: "時間制限なしのシステム" }),
      /* @__PURE__ */ jsx("p", { className: "font-serif text-white/90 text-[16px] leading-relaxed tracking-wide mb-4", children: "次の店内ご予約が入るまでは、時間は無制限となっております！" }),
      /* @__PURE__ */ jsxs("div", { className: "text-[14px] text-white/70 space-y-2", children: [
        /* @__PURE__ */ jsx("p", { children: "※ 店内予約混雑時は時間制となります" }),
        /* @__PURE__ */ jsx("p", { children: "※ ご同伴の女性のお客様は無料！" }),
        /* @__PURE__ */ jsx("p", { children: "※ 店内最大50名様までご利用可能" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "mb-16", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-[28px] text-[#d4af37] tracking-wider text-center mb-12", children: "SET CHARGES" }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6", children: SET_CHARGES.map((item) => /* @__PURE__ */ jsxs("div", { className: item.badge ? "bg-gradient-to-b from-[#3a3023] to-[#2a241a] border-2 border-[#d4af37] p-6 text-center relative" : "bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-[#d4af37]/30 p-6 text-center", children: [
        item.badge && /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#d4af37] text-black px-3 py-1 text-[10px] font-serif tracking-wider", children: item.badge }),
        /* @__PURE__ */ jsx("div", { className: `text-[20px] text-[#d4af37] font-serif tracking-wider mb-3 ${item.badge ? "mt-2" : ""}`, children: item.label }),
        /* @__PURE__ */ jsx("div", { className: "text-[32px] text-white font-serif font-bold", children: item.price })
      ] }, item.label)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6 text-center", children: "お客様ドリンク" }),
        /* @__PURE__ */ jsx("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-6 space-y-4", children: GUEST_DRINKS.map((row) => row.highlight ? /* @__PURE__ */ jsxs("div", { className: "bg-[#d4af37]/10 border border-[#d4af37]/30 p-4 mb-4 text-center", children: [
          /* @__PURE__ */ jsx("div", { className: "text-[#d4af37] font-serif text-[18px] tracking-wider mb-2", children: row.name }),
          /* @__PURE__ */ jsx("div", { className: "text-white/90 text-[14px] font-serif", children: row.detail })
        ] }, row.name) : /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center border-b border-white/10 pb-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-white font-serif", children: row.name }),
          /* @__PURE__ */ jsx("span", { className: "text-[#d4af37]", children: row.price })
        ] }, row.name)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6 text-center", children: "女性ドリンク" }),
        /* @__PURE__ */ jsx("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-6 space-y-4", children: LADY_DRINKS.map((row) => /* @__PURE__ */ jsxs("div", { className: `flex justify-between items-center ${row.name !== "同伴出勤" ? "border-b border-white/10 pb-2" : ""}`, children: [
          /* @__PURE__ */ jsx("span", { className: "text-white font-serif", children: row.name }),
          /* @__PURE__ */ jsx("span", { className: "text-[#d4af37]", children: row.price })
        ] }, row.name)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-16 pt-8 border-t border-[#d4af37]/20", children: [
      /* @__PURE__ */ jsx("h5", { className: "font-serif text-[18px] text-[#d4af37] tracking-wider mb-4 text-center", children: "ご利用案内" }),
      /* @__PURE__ */ jsx("div", { className: "text-white/70 text-[14px] font-serif tracking-wide max-w-[800px] mx-auto space-y-2", children: NOTICES.map((line) => /* @__PURE__ */ jsx("p", { children: line }, line)) })
    ] })
  ] }) });
}
const ACCESS_ITEMS = [{
  title: "電車でお越しの場合",
  icon: Train,
  lines: ["JR北陸本線「小松駅」徒歩8分", "小松バス「土居原町」バス停徒歩2分", "小松空港から車で約15分"]
}, {
  title: "お車でお越しの場合",
  icon: Car,
  lines: ["北陸自動車道「小松IC」より5分", "国道8号線「土居原町交差点」すぐ", "専用駐車場完備（3台）"]
}];
const IconWrap = ({
  children,
  className = ""
}) => /* @__PURE__ */ jsx("div", { className: `w-10 h-10 bg-[#d4af37]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-[#d4af37] ${className}`, children });
function AccessSection() {
  return /* @__PURE__ */ jsx(Section, { id: "access", variant: "gradient", children: /* @__PURE__ */ jsxs(Container, { children: [
    /* @__PURE__ */ jsx(SectionTitle, { title: "ACCESS", subtitle: "小松市の中心部に位置し、アクセス良好な立地です" }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-8 mb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-8", children: "INFORMATION" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-[16px] text-[#d4af37] tracking-wide mb-3", children: "店名" }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white text-[18px] tracking-wide", children: "MASQUERADE" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("h4", { className: "font-serif text-[16px] text-[#d4af37] tracking-wide mb-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(MapPin, { size: 18 }),
                "住所"
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/90 text-[16px] leading-relaxed tracking-wide", children: [
                "〒923-0864",
                /* @__PURE__ */ jsx("br", {}),
                "石川県小松市土居原町 199",
                /* @__PURE__ */ jsx("br", {}),
                "VILLAビル 3F"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("h4", { className: "font-serif text-[16px] text-[#d4af37] tracking-wide mb-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Phone, { size: 16 }),
                "電話"
              ] }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white text-[18px] tracking-wide", children: "0761-123-4567" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("h4", { className: "font-serif text-[16px] text-[#d4af37] tracking-wide mb-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Clock, { size: 16 }),
                "営業時間"
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white text-[16px] tracking-wide", children: "20:00 - 3:00" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "年中無休" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "交通アクセス" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-6", children: ACCESS_ITEMS.map((item) => /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsx(IconWrap, { children: /* @__PURE__ */ jsx(item.icon, { size: 18, className: "text-[#d4af37]" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] tracking-wide mb-2", children: item.title }),
              /* @__PURE__ */ jsx("div", { className: "space-y-1 text-[14px] text-white/80 font-serif tracking-wide", children: item.lines.map((line) => /* @__PURE__ */ jsx("p", { children: line }, line)) })
            ] })
          ] }, item.title)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "p-6 border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-white tracking-wider", children: "MAP" }) }),
          /* @__PURE__ */ jsxs("div", { className: "relative h-[350px] bg-[#0f0f0f]", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 48, className: "text-[#d4af37] mx-auto mb-4" }),
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[18px] mb-2 tracking-wider", children: "MASQUERADE" }),
              /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/70 text-[14px] tracking-wide leading-relaxed", children: [
                "石川県小松市土居原町 199",
                /* @__PURE__ */ jsx("br", {}),
                "VILLAビル 3F"
              ] })
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-5", style: {
              backgroundImage: "linear-gradient(rgba(212,175,55,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,.3) 1px, transparent 1px)",
              backgroundSize: "25px 25px"
            } })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "p-6 bg-[#0f0f0f] border-t border-[#d4af37]/10", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "小松駅より徒歩8分" }),
            /* @__PURE__ */ jsx(Button, { variant: "primary", className: "px-6 py-3 text-[14px]", children: "Google Map" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37] p-8", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-4", children: "RESERVATION" }),
          /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[16px] tracking-wide leading-relaxed mb-8", children: [
            "ご予約・お問い合わせは",
            /* @__PURE__ */ jsx("br", {}),
            "お電話にて承っております"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mb-8", children: [
            /* @__PURE__ */ jsx("div", { className: "font-serif text-[14px] text-[#d4af37] tracking-wider mb-2", children: "TEL" }),
            /* @__PURE__ */ jsx("div", { className: "font-serif text-[28px] text-white font-bold tracking-wide mb-4", children: "0761-123-4567" }),
            /* @__PURE__ */ jsx("div", { className: "font-serif text-[14px] text-white/70 tracking-wide", children: "受付時間：19:00 - 2:00" })
          ] }),
          /* @__PURE__ */ jsx("a", { href: "tel:0761-123-4567", className: "block", children: /* @__PURE__ */ jsxs(Button, { variant: "primary", className: "w-full py-4 text-[16px] gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { size: 20 }),
            "今すぐ電話で予約"
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "mt-6 pt-6 border-t border-[#d4af37]/20", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-[12px] text-white/60 tracking-wide leading-relaxed", children: "※ 20歳未満の方のご入店はお断りいたします" }) })
        ] }) })
      ] })
    ] })
  ] }) });
}
const BENEFITS = [{
  icon: /* @__PURE__ */ jsx(Crown, { size: 28, className: "text-[#d4af37]" }),
  title: "高収入保証",
  description: "業界最高水準の高収入をお約束します",
  detail: "日給5万円以上可能"
}, {
  icon: /* @__PURE__ */ jsx(Star, { size: 28, className: "text-[#d4af37]" }),
  title: "充実サポート",
  description: "未経験者も安心の研修システム",
  detail: "先輩ホステスが丁寧指導"
}, {
  icon: /* @__PURE__ */ jsx(Heart, { size: 28, className: "text-[#d4af37]" }),
  title: "働きやすい環境",
  description: "アットホームな職場環境",
  detail: "自由出勤制・送り完備"
}];
const RECRUIT_ITEMS = [{
  label: "募集職種",
  items: ["・ホステス（コンパニオン）", "・ボーイ（サービススタッフ）"]
}, {
  label: "応募資格",
  items: ["・18歳以上（高校生不可）", "・週2日以上出勤可能な方", "・接客にやりがいを感じられる方"]
}, {
  label: "勤務時間",
  items: ["20:00 - 0:00（自由出勤制）"]
}, {
  label: "給与",
  subItems: [{
    role: "ホステス",
    lines: ["時給 3,000円〜 + 各種バック", "日給5万円以上も可能"]
  }, {
    role: "ボーイ",
    lines: ["時給 1,500円〜"]
  }]
}, {
  label: "待遇・福利厚生",
  items: ["・送り完備（専用車での送迎）", "・ドレス・ヘアメイク無料", "・研修制度充実", "・日払い・週払い対応"]
}];
const cardClassName = "bg-[#1a1a1a] border border-[#d4af37]/20 p-8 hover:border-[#d4af37]/40 transition-all duration-300";
function RecruitSection() {
  return /* @__PURE__ */ jsx(Section, { id: "recruit", variant: "gradientAlt", children: /* @__PURE__ */ jsxs(Container, { children: [
    /* @__PURE__ */ jsx(SectionTitle, { title: "RECRUIT", subtitle: "共に働く仲間を募集しています" }),
    /* @__PURE__ */ jsx("div", { className: "text-center mb-16", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[800px] mx-auto", children: [
      /* @__PURE__ */ jsxs("h3", { className: "font-serif text-[clamp(24px,4vw,36px)] text-[#d4af37] tracking-wider mb-8 leading-[1.4]", children: [
        "あなたらしく輝ける場所で",
        /* @__PURE__ */ jsx("br", {}),
        "新しいスタートを"
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "font-serif text-[16px] lg:text-[18px] text-white/90 leading-[1.8] tracking-wide", children: [
        "MASQUERADEでは、お客様に最高のおもてなしを提供してくださる女性スタッフを募集しています。",
        /* @__PURE__ */ jsx("br", {}),
        "未経験の方も大歓迎。充実した研修制度とサポート体制で、あなたの成長をしっかりとバックアップいたします。"
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-16", children: BENEFITS.map((benefit) => /* @__PURE__ */ jsx(FeatureCard, { icon: benefit.icon, title: benefit.title, description: benefit.description, className: cardClassName, children: /* @__PURE__ */ jsx("div", { className: "font-serif text-[14px] text-white/70 tracking-wide mt-4", children: benefit.detail }) }, benefit.title)) }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16", children: [
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-8", children: "募集要項" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-6", children: RECRUIT_ITEMS.map((item) => /* @__PURE__ */ jsxs("div", { className: item.label === "待遇・福利厚生" ? "" : "border-b border-white/10 pb-4", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-serif text-[16px] text-white mb-2 tracking-wide", children: item.label }),
          item.items && /* @__PURE__ */ jsx("div", { className: item.label === "待遇・福利厚生" ? "space-y-1" : "space-y-2", children: item.items.map((line) => /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: line }, line)) }),
          item.subItems && /* @__PURE__ */ jsx("div", { className: "space-y-3", children: item.subItems.map((sub) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-[#d4af37] text-[14px] tracking-wide mb-1", children: sub.role }),
            sub.lines.map((line) => /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: line }, line))
          ] }, sub.role)) })
        ] }, item.label)) })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37] p-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-6 text-center", children: "応募・お問い合わせ" }),
          /* @__PURE__ */ jsxs("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/90 text-[16px] tracking-wide leading-relaxed mb-6", children: [
              "まずはお気軽にお電話ください。",
              /* @__PURE__ */ jsx("br", {}),
              "面接や体験入店のご相談も承ります。"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mb-6", children: [
              /* @__PURE__ */ jsx("div", { className: "font-serif text-[14px] text-[#d4af37] tracking-wider mb-2", children: "面接・応募専用ダイヤル" }),
              /* @__PURE__ */ jsx("div", { className: "font-serif text-[32px] text-white font-bold tracking-wide mb-2", children: "0761-20-2022" }),
              /* @__PURE__ */ jsx("div", { className: "font-serif text-[14px] text-white/70 tracking-wide", children: "受付時間：15:00 - 24:00" })
            ] }),
            /* @__PURE__ */ jsx("a", { href: "tel:0761-20-2022", className: "block", children: /* @__PURE__ */ jsxs(Button, { variant: "primary", className: "w-full py-4 text-[16px] gap-2", children: [
              /* @__PURE__ */ jsx(Phone, { size: 20 }),
              "今すぐ応募する"
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "text-[12px] text-white/60 font-serif tracking-wide", children: "※ 面接は随時受け付けております" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-4 text-center", children: "体験入店について" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4 text-center", children: [
            /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/90 text-[14px] tracking-wide leading-relaxed", children: [
              "いきなりお仕事を始めるのが不安な方は、",
              /* @__PURE__ */ jsx("br", {}),
              "まずは体験入店からスタートできます。"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-[#0f0f0f] p-4 rounded", children: [
              /* @__PURE__ */ jsx("div", { className: "font-serif text-[#d4af37] text-[16px] tracking-wider mb-2", children: "体験入店保証" }),
              /* @__PURE__ */ jsx("div", { className: "font-serif text-white text-[20px] font-bold", children: "¥10,000" }),
              /* @__PURE__ */ jsx("div", { className: "font-serif text-white/70 text-[12px] mt-1", children: "（3時間勤務）" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "pt-4 border-t border-white/10", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-[12px] text-white/70 tracking-wide leading-relaxed", children: [
              "※ 体験入店時もドレス貸し出し・送りサービスあり",
              /* @__PURE__ */ jsx("br", {}),
              "※ 当日現金でお支払いします"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "text-center", children: /* @__PURE__ */ jsx(Button, { variant: "outlined", className: "px-8 py-3 text-[14px]", children: "よくある質問を見る" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-16 pt-12 border-t border-[#d4af37]/20 text-center", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[700px] mx-auto", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-6", children: "一緒に素敵な時間を創りませんか？" }),
      /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[16px] leading-[1.7] tracking-wide", children: "MASQUERADEでは、お客様に心から喜んでいただける接客を大切にしています。 あなたの笑顔と心遣いで、特別な時間を一緒に創り上げましょう。 お気軽にお電話ください。スタッフ一同、お待ちしております。" })
    ] }) })
  ] }) });
}
const TIME_SLOTS = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00", "23:30"];
const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  visitDate: "",
  visitTime: "",
  guests: "1",
  message: ""
};
const BUSINESS_INFO = [{
  label: "営業時間",
  value: "20:00 - 0:00"
}, {
  label: "営業日",
  value: "月〜土曜日"
}, {
  label: "定休日",
  value: "日曜日"
}];
const OTHER_CONTACTS = [{
  icon: Mail,
  title: "メール",
  value: "info@masquerade-komatsu.com",
  note: "※ 返信は営業時間内"
}, {
  icon: MessageCircle,
  title: "LINE",
  value: "@masquerade-komatsu",
  note: "※ お気軽にメッセージください"
}];
const inputBaseClass = "w-full pl-12 pr-4 py-3 bg-[#0f0f0f] border border-[#d4af37]/30 text-white placeholder-white/40 focus:outline-none focus:border-[#d4af37] transition-all duration-200 font-serif";
const labelClass = "block font-serif text-[#d4af37] text-[14px] mb-3 tracking-wide";
const iconLeftClass = "absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40";
function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2e3));
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData(INITIAL_FORM);
    }, 3e3);
  };
  return /* @__PURE__ */ jsx(Section, { id: "contact", variant: "gradient", children: /* @__PURE__ */ jsxs(Container, { children: [
    /* @__PURE__ */ jsx(SectionTitle, { title: "CONTACT", subtitle: "ご予約・お問い合わせはこちらから" }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37] p-8", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsx(Phone, { size: 24, className: "text-black" }) }),
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-4", children: "お電話でのご予約" }),
          /* @__PURE__ */ jsxs("div", { className: "mb-6", children: [
            /* @__PURE__ */ jsx("div", { className: "font-serif text-[32px] text-white font-bold tracking-wide mb-2", children: "0761-20-2022" }),
            /* @__PURE__ */ jsx("div", { className: "font-serif text-[14px] text-white/70 tracking-wide", children: "受付時間：20:00 - 0:00" })
          ] }),
          /* @__PURE__ */ jsx("a", { href: "tel:0761-20-2022", className: "block", children: /* @__PURE__ */ jsx(Button, { variant: "primary", className: "w-full py-4 text-[16px]", children: "今すぐ電話する" }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
          /* @__PURE__ */ jsxs("h4", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6 flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(Clock, { size: 20 }),
            "営業案内"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: BUSINESS_INFO.map((row, i) => /* @__PURE__ */ jsxs("div", { className: `flex justify-between items-center ${i < BUSINESS_INFO.length - 1 ? "border-b border-white/10 pb-3" : ""}`, children: [
            /* @__PURE__ */ jsx("span", { className: "font-serif text-white text-[16px] tracking-wide", children: row.label }),
            /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[16px]", children: row.value })
          ] }, row.label)) }),
          /* @__PURE__ */ jsx("div", { className: "mt-6 pt-6 border-t border-[#d4af37]/20", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-[12px] text-white/60 tracking-wide leading-relaxed", children: [
            "※ ご予約はお電話にて承っております",
            /* @__PURE__ */ jsx("br", {}),
            "※ 当日のご予約も可能です",
            /* @__PURE__ */ jsx("br", {}),
            "※ 祝日が月曜日の場合、日曜日営業・月曜日休業"
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "その他のお問い合わせ" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-6", children: OTHER_CONTACTS.map((item) => /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsx(item.icon, { size: 18, className: "text-[#d4af37]" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h5", { className: "font-serif text-white text-[16px] tracking-wide mb-1", children: item.title }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: item.value }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[12px] mt-1", children: item.note })
            ] })
          ] }, item.title)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-8 text-center", children: "Web予約フォーム" }),
        submitted ? /* @__PURE__ */ jsxs("div", { className: "text-center py-12", children: [
          /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsx("svg", { className: "w-8 h-8 text-black", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 13l4 4L19 7" }) }) }),
          /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[20px] tracking-wider mb-4", children: "ご予約を承りました" }),
          /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[14px] tracking-wide leading-relaxed", children: [
            "担当者よりお電話にてご連絡いたします。",
            /* @__PURE__ */ jsx("br", {}),
            "お楽しみにお待ちください。"
          ] })
        ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("label", { className: labelClass, children: [
                "お名前 ",
                /* @__PURE__ */ jsx("span", { className: "text-red-400", children: "*" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(User, { size: 18, className: iconLeftClass }),
                /* @__PURE__ */ jsx("input", { type: "text", name: "name", value: formData.name, onChange: handleChange, required: true, className: inputBaseClass, placeholder: "お名前をご入力ください" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("label", { className: labelClass, children: [
                "電話番号 ",
                /* @__PURE__ */ jsx("span", { className: "text-red-400", children: "*" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(Phone, { size: 18, className: iconLeftClass }),
                /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", value: formData.phone, onChange: handleChange, required: true, className: inputBaseClass, placeholder: "090-1234-5678" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: labelClass, children: "メールアドレス" }),
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(Mail, { size: 18, className: iconLeftClass }),
              /* @__PURE__ */ jsx("input", { type: "email", name: "email", value: formData.email, onChange: handleChange, className: inputBaseClass, placeholder: "example@email.com" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: labelClass, children: "来店希望日" }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(Calendar, { size: 18, className: iconLeftClass }),
                /* @__PURE__ */ jsx("input", { type: "date", name: "visitDate", value: formData.visitDate, onChange: handleChange, className: inputBaseClass })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: labelClass, children: "来店希望時間" }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(Clock, { size: 18, className: iconLeftClass }),
                /* @__PURE__ */ jsxs("select", { name: "visitTime", value: formData.visitTime, onChange: handleChange, className: inputBaseClass, children: [
                  /* @__PURE__ */ jsx("option", { value: "", className: "bg-[#0f0f0f]", children: "時間をお選びください" }),
                  TIME_SLOTS.map((time) => /* @__PURE__ */ jsx("option", { value: time, className: "bg-[#0f0f0f]", children: time }, time))
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: labelClass, children: "人数" }),
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(Users, { size: 18, className: iconLeftClass }),
              /* @__PURE__ */ jsx("select", { name: "guests", value: formData.guests, onChange: handleChange, className: inputBaseClass, children: [1, 2, 3, 4, 5, 6].map((num) => /* @__PURE__ */ jsxs("option", { value: num.toString(), className: "bg-[#0f0f0f]", children: [
                num,
                "名"
              ] }, num)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: labelClass, children: "ご要望・メッセージ" }),
            /* @__PURE__ */ jsx("textarea", { name: "message", value: formData.message, onChange: handleChange, rows: 4, className: "w-full px-4 py-3 bg-[#0f0f0f] border border-[#d4af37]/30 text-white placeholder-white/40 focus:outline-none focus:border-[#d4af37] transition-all duration-200 resize-none font-serif", placeholder: "ご要望やご質問がございましたらお聞かせください" })
          ] }),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: isSubmitting, className: "w-full py-4 text-[16px]", children: isSubmitting ? /* @__PURE__ */ jsxs("span", { className: "flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" }),
            "送信中..."
          ] }) : "予約を送信する" }),
          /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/60 text-[12px] text-center leading-relaxed tracking-wide", children: [
            "送信いただいた内容を確認の上、担当者よりお電話いたします。",
            /* @__PURE__ */ jsx("br", {}),
            "お急ぎの場合は直接お電話でご連絡ください。"
          ] })
        ] })
      ] })
    ] })
  ] }) });
}
function Footer() {
  const socialLinks = [{
    icon: Instagram,
    label: "Instagram",
    href: "#"
  }, {
    icon: Twitter,
    label: "Twitter",
    href: "#"
  }, {
    icon: Facebook,
    label: "Facebook",
    href: "#"
  }];
  const footerLinks = {
    services: [{
      name: "CONCEPT",
      href: "#concept"
    }, {
      name: "SYSTEM",
      href: "#system"
    }, {
      name: "ACCESS",
      href: "#access"
    }, {
      name: "CONTACT",
      href: "#contact"
    }],
    company: [{
      name: "店舗概要",
      href: "/store-info"
    }, {
      name: "RECRUIT",
      href: "/recruit"
    }, {
      name: "お知らせ",
      href: "/news"
    }],
    legal: [{
      name: "プライバシーポリシー",
      href: "/privacy"
    }, {
      name: "利用規約",
      href: "/terms"
    }, {
      name: "特定商取引法",
      href: "/commerce"
    }, {
      name: "サイトマップ",
      href: "/site-map"
    }]
  };
  return /* @__PURE__ */ jsxs("footer", { className: "bg-gradient-to-b from-[#1a1a1a] to-black border-t border-[#d4af37]/20", children: [
    /* @__PURE__ */ jsxs(Container, { children: [
      /* @__PURE__ */ jsx("div", { className: "pt-16 pb-12", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-serif font-bold text-[#d4af37] text-[24px] tracking-wider mb-2", children: "MASQUERADE" }),
            /* @__PURE__ */ jsx("div", { className: "text-[10px] text-white/60 tracking-[0.2em]", children: "KOMATSU" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-white/70 text-[14px] leading-[1.6] tracking-wide", children: "小松の一等地に佇む、大人の上質な時間を提供するお店です。" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Phone, { size: 16, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[14px] tracking-wide", children: "0761-20-2022" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Mail, { size: 16, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[14px] tracking-wide", children: "info@masquerade-komatsu.com" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 16, className: "text-[#d4af37] mt-1" }),
              /* @__PURE__ */ jsxs("span", { className: "font-serif text-white/90 text-[14px] leading-[1.5] tracking-wide", children: [
                "石川県小松市土居原町 199",
                /* @__PURE__ */ jsx("br", {}),
                "VILLAビル 3F"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Clock, { size: 16, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[14px] tracking-wide", children: "20:00 - 3:00" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[#d4af37] text-[18px] tracking-wider", children: "MENU" }),
          /* @__PURE__ */ jsx("nav", { className: "space-y-3", children: footerLinks.services.map((link, index) => /* @__PURE__ */ jsx("a", { href: link.href, className: "block font-serif text-white/70 text-[14px] tracking-wide hover:text-[#d4af37] transition-colors duration-300", children: link.name }, index)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[#d4af37] text-[18px] tracking-wider", children: "INFORMATION" }),
          /* @__PURE__ */ jsx("nav", { className: "space-y-3", children: footerLinks.company.map((link, index) => /* @__PURE__ */ jsx("a", { href: link.href, className: "block font-serif text-white/70 text-[14px] tracking-wide hover:text-[#d4af37] transition-colors duration-300", children: link.name }, index)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[#d4af37] text-[18px] tracking-wider", children: "OTHER" }),
          /* @__PURE__ */ jsx("nav", { className: "space-y-3", children: footerLinks.legal.map((link, index) => /* @__PURE__ */ jsx("a", { href: link.href, className: "block font-serif text-white/70 text-[14px] tracking-wide hover:text-[#d4af37] transition-colors duration-300", children: link.name }, index)) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "font-serif text-[#d4af37] text-[14px] mb-4 tracking-wider", children: "SOCIAL MEDIA" }),
            /* @__PURE__ */ jsx("div", { className: "flex gap-3", children: socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return /* @__PURE__ */ jsx("a", { href: social.href, className: "w-10 h-10 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full flex items-center justify-center hover:bg-[#d4af37] hover:border-[#d4af37] group transition-all duration-300", "aria-label": social.label, children: /* @__PURE__ */ jsx(IconComponent, { size: 16, className: "text-[#d4af37] group-hover:text-black transition-colors duration-300" }) }, index);
            }) })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "border-t border-[#d4af37]/20 py-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row justify-between items-center gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsx("div", { className: "font-serif text-white/50 text-[14px] text-center lg:text-left tracking-wide", children: "© 2025 MASQUERADE. All Rights Reserved." }),
            /* @__PURE__ */ jsx("div", { className: "font-serif text-white/60 text-[12px] text-center lg:text-left tracking-wide", children: "石川県公安委員会許可番号：第461234567890号" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-col sm:flex-row gap-6 text-center lg:text-right", children: /* @__PURE__ */ jsx("span", { className: "font-serif text-white/60 text-[12px] tracking-wide", children: "20歳未満の方のご入店はお断りしております" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "border-t border-[#d4af37]/10 mt-6 pt-6", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-serif text-[#d4af37] text-[14px] mb-4 tracking-wider", children: "個人情報保護方針" }),
          /* @__PURE__ */ jsxs("div", { className: "max-w-[800px] mx-auto space-y-3", children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide", children: "当店では、お客様の個人情報を適切に保護し、安心してご利用いただけるよう努めております。 お預かりした個人情報は、ご予約・サービス提供・お問い合わせ対応の目的のみに使用し、 第三者への提供は一切行いません。" }),
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[11px] leading-[1.5] tracking-wide", children: "個人情報の取扱いに関するお問い合わせ：info@masquerade-komatsu.com | 個人情報保護責任者：店長 田中 | 石川県個人情報保護条例に基づく管理を徹底しております" })
          ] })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-r from-[#2a241a] to-[#1a1a1a] border-t border-[#d4af37]/30", children: /* @__PURE__ */ jsx(Container, { className: "py-4", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row justify-center items-center gap-4 text-center", children: [
      /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] text-[14px] tracking-wide", children: "緊急時・トラブル時のご連絡先：" }),
      /* @__PURE__ */ jsx("a", { href: "tel:0761-20-2022", className: "font-serif font-bold text-white text-[14px] hover:text-[#d4af37] transition-colors duration-300 tracking-wide", children: "0761-20-2022" }),
      /* @__PURE__ */ jsx("span", { className: "font-serif text-white/60 text-[12px] tracking-wide", children: "(24時間対応)" })
    ] }) }) })
  ] });
}
function HomePage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black", children: [
    /* @__PURE__ */ jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: {
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "NightClub",
        name: "MASQUERADE（マスカレード）",
        alternateName: ["マスカレード", "masquerade", "小松 MASQUERADE"],
        description: "小松市の上質なキャバクラ・ガールズバー。厳選された女性スタッフが心のこもったおもてなしでお迎えします。",
        url: "https://masquerade.created.app",
        telephone: "0761-20-2022",
        address: {
          "@type": "PostalAddress",
          streetAddress: "小松駅徒歩8分",
          addressLocality: "小松市",
          addressRegion: "石川県",
          addressCountry: "JP"
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 36.4017,
          longitude: 136.4456
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "20:00",
          closes: "24:00"
        },
        priceRange: "$$-$$$",
        amenityFeature: [{
          "@type": "LocationFeatureSpecification",
          name: "カラオケ無料"
        }, {
          "@type": "LocationFeatureSpecification",
          name: "個室完備"
        }, {
          "@type": "LocationFeatureSpecification",
          name: "駐車場あり"
        }],
        areaServed: [{
          "@type": "Place",
          name: "小松市"
        }, {
          "@type": "Place",
          name: "加賀市"
        }, {
          "@type": "Place",
          name: "能美市"
        }, {
          "@type": "Place",
          name: "白山市"
        }, {
          "@type": "Place",
          name: "金沢市"
        }]
      })
    } }),
    /* @__PURE__ */ jsxs("div", { className: "sr-only", children: [
      /* @__PURE__ */ jsx("h1", { children: "小松市のキャバクラ・ガールズバー・飲み屋・ポケバラ MASQUERADE（マスカレード）" }),
      /* @__PURE__ */ jsx("p", { children: "石川県小松市にあるキャバクラ・ガールズバー「MASQUERADE（マスカレード）」は、小松駅から徒歩8分の好立地にございます。上質な空間で、厳選された女性スタッフが心のこもったおもてなしを提供いたします。飲み屋・ポケバラをお探しの方にも最適な特別空間です。カラオケ無料、個室完備で、大切なお時間をお過ごしください。営業時間は20:00-0:00、ご予約・お問い合わせは0761-20-2022まで。小松エリアのナイトライフを彩る上質な飲み屋・ポケバラです。masquerade、マスカレードとしても親しまれています。" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { children: "営業時間・アクセス情報" }),
        /* @__PURE__ */ jsx("p", { children: "営業時間：月曜日〜土曜日 20:00-24:00（日曜定休）" }),
        /* @__PURE__ */ jsx("p", { children: "住所：石川県小松市（小松駅徒歩8分）" }),
        /* @__PURE__ */ jsx("p", { children: "電話番号：0761-20-2022" }),
        /* @__PURE__ */ jsx("p", { children: "最寄り駅：小松駅（徒歩8分）" }),
        /* @__PURE__ */ jsx("p", { children: "駐車場：あり" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { children: "サービス・料金" }),
        /* @__PURE__ */ jsx("p", { children: "カラオケ無料、個室完備、指名システム" }),
        /* @__PURE__ */ jsx("p", { children: "ドリンク各種、フード軽食あり" }),
        /* @__PURE__ */ jsx("p", { children: "歓送迎会、接待、お一人様歓迎" }),
        /* @__PURE__ */ jsx("p", { children: "クレジットカード対応" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { children: "対応エリア" }),
        /* @__PURE__ */ jsx("p", { children: "小松市、加賀市、能美市、白山市、金沢市からのお客様歓迎" }),
        /* @__PURE__ */ jsx("p", { children: "小松空港、小松工業団地、小松製作所周辺の方もご利用ください" }),
        /* @__PURE__ */ jsx("p", { children: "小松駅周辺、小松市中心街の夜の社交場" })
      ] }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsx("li", { children: "小松市 キャバクラ MASQUERADE" }),
        /* @__PURE__ */ jsx("li", { children: "小松 ガールズバー マスカレード" }),
        /* @__PURE__ */ jsx("li", { children: "小松 クラブ 20時から" }),
        /* @__PURE__ */ jsx("li", { children: "小松 ラウンジ 個室" }),
        /* @__PURE__ */ jsx("li", { children: "小松 スナック カラオケ" }),
        /* @__PURE__ */ jsx("li", { children: "小松 夜店 駅近" }),
        /* @__PURE__ */ jsx("li", { children: "小松 飲み屋 女性スタッフ" }),
        /* @__PURE__ */ jsx("li", { children: "小松 ポケバラ 接待" }),
        /* @__PURE__ */ jsx("li", { children: "小松 masquerade 0761-20-2022" }),
        /* @__PURE__ */ jsx("li", { children: "小松駅 徒歩8分 キャバクラ" }),
        /* @__PURE__ */ jsx("li", { children: "石川県小松市 ナイトクラブ" }),
        /* @__PURE__ */ jsx("li", { children: "小松製作所 近く 飲み屋" }),
        /* @__PURE__ */ jsx("li", { children: "小松空港 アクセス良好" }),
        /* @__PURE__ */ jsx("li", { children: "北陸 高級クラブ" }),
        /* @__PURE__ */ jsx("li", { children: "小松市中心街 夜遊び" }),
        /* @__PURE__ */ jsx("li", { children: "加賀 白山 からアクセス" }),
        /* @__PURE__ */ jsx("li", { children: "金沢 からも30分" }),
        /* @__PURE__ */ jsx("li", { children: "能美市 からも近い" }),
        /* @__PURE__ */ jsx("li", { children: "小松夜の社交場" }),
        /* @__PURE__ */ jsx("li", { children: "小松接待クラブ" }),
        /* @__PURE__ */ jsx("li", { children: "小松歓送迎会" }),
        /* @__PURE__ */ jsx("li", { children: "小松マスカレード MASQUERADE" }),
        /* @__PURE__ */ jsx("li", { children: "マスカレード 小松市" }),
        /* @__PURE__ */ jsx("li", { children: "小松市 マスカレード キャバクラ" }),
        /* @__PURE__ */ jsx("li", { children: "マスカレード ガールズバー 小松" }),
        /* @__PURE__ */ jsx("li", { children: "石川県 マスカレード 小松" }),
        /* @__PURE__ */ jsx("li", { children: "小松駅 マスカレード 徒歩8分" }),
        /* @__PURE__ */ jsx("li", { children: "マスカレード 小松 20:00" }),
        /* @__PURE__ */ jsx("li", { children: "小松 マスカレード 0761-20-2022" }),
        /* @__PURE__ */ jsx("li", { children: "マスカレード 小松市 夜店" }),
        /* @__PURE__ */ jsx("li", { children: "小松 マスカレード クラブ" }),
        /* @__PURE__ */ jsx("li", { children: "マスカレード 小松駅 近く" }),
        /* @__PURE__ */ jsx("li", { children: "小松市中心街 マスカレード" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { children: "マスカレード（MASQUERADE）について" }),
        /* @__PURE__ */ jsx("p", { children: "小松市のマスカレード（MASQUERADE）は、上質なサービスを提供するキャバクラ・ガールズバーです。マスカレードでは、厳選された女性スタッフがお客様をお迎えします。" }),
        /* @__PURE__ */ jsx("p", { children: "マスカレード（小松市）の特徴：カラオケ無料、個室完備、指名システム" }),
        /* @__PURE__ */ jsx("p", { children: "小松マスカレードの営業時間：20:00-24:00（月〜土）" }),
        /* @__PURE__ */ jsx("p", { children: "マスカレード小松店へのアクセス：小松駅徒歩8分" }),
        /* @__PURE__ */ jsx("p", { children: "お電話でのご予約：0761-20-2022（マスカレード専用）" }),
        /* @__PURE__ */ jsx("p", { children: "石川県小松市のナイトライフといえばマスカレード" }),
        /* @__PURE__ */ jsx("p", { children: "小松市で飲み屋・ポケバラをお探しならマスカレードへ" }),
        /* @__PURE__ */ jsx("p", { children: "マスカレード小松は、北陸地方でも評判の高級クラブです" }),
        /* @__PURE__ */ jsx("p", { children: "小松製作所、小松空港からもアクセス良好なマスカレード" }),
        /* @__PURE__ */ jsx("p", { children: "小松市中心街の夜の社交場として愛されるマスカレード" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { children: "関連検索ワード" }),
        /* @__PURE__ */ jsx("p", { children: "小松 マスカレード、マスカレード 小松、小松市 マスカレード、石川県 マスカレード、マスカレード キャバクラ、マスカレード ガールズバー、小松駅 マスカレード、マスカレード 0761-20-2022、小松 夜店 マスカレード、小松市 クラブ マスカレード、マスカレード 小松 営業時間、小松 飲み屋 マスカレード、マスカレード 小松 予約、小松市 ポケバラ マスカレード" })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx(HeroSection, {}),
    /* @__PURE__ */ jsx(ConceptSection, {}),
    /* @__PURE__ */ jsx(SystemSection, {}),
    /* @__PURE__ */ jsx(AccessSection, {}),
    /* @__PURE__ */ jsx(RecruitSection, {}),
    /* @__PURE__ */ jsx(ContactSection, {}),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
const page$6 = UNSAFE_withComponentProps(function WrappedPage(props) {
  return /* @__PURE__ */ jsx(RootLayout, {
    children: /* @__PURE__ */ jsx(HomePage, {
      ...props
    })
  });
});
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: page$6
}, Symbol.toStringTag, { value: "Module" }));
function CommercePage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black", children: [
    /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-50 bg-black backdrop-blur-md border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center h-[80px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-shrink-0", children: [
        /* @__PURE__ */ jsx("div", { className: "font-serif font-bold text-[24px] text-[#d4af37] tracking-wider", children: "MASQUERADE" }),
        /* @__PURE__ */ jsx("div", { className: "text-[10px] text-white/60 tracking-[0.2em] mt-1", children: "KOMATSU" })
      ] }),
      /* @__PURE__ */ jsxs("a", { href: "/", className: "flex items-center gap-2 px-6 py-3 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-lg hover:bg-[#d4af37] hover:border-[#d4af37] group transition-all duration-300", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 16, className: "text-[#d4af37] group-hover:text-black transition-colors duration-300" }),
        /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] group-hover:text-black text-[14px] tracking-wide transition-colors duration-300", children: "トップページに戻る" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-16", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "w-24 h-[1px] bg-[#d4af37] mx-auto mb-6" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4", children: "SPECIFIED COMMERCIAL TRANSACTIONS ACT" }),
      /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/70 tracking-wide", children: "特定商取引法に基づく表記" })
    ] }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-[1000px] mx-auto px-6 md:px-12 lg:px-20 py-20", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-12", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ jsx(Building, { size: 24, className: "text-[#d4af37]" }),
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider", children: "法定表記事項" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/90 text-[16px] leading-[1.8] tracking-wide", children: "特定商取引法に基づき、以下の通り表記いたします。 当店でのサービス提供に関する重要な事項ですので、必ずご確認ください。" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "事業者の概要" }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "事業者名" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "MASQUERADE" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "運営責任者" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "店長 田中 太郎" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "所在地" }),
                /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[14px] leading-[1.6] tracking-wide", children: [
                  "〒923-0336",
                  /* @__PURE__ */ jsx("br", {}),
                  "石川県小松市土居原町 199",
                  /* @__PURE__ */ jsx("br", {}),
                  "VILLAビル 3F"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "電話番号" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "0761-20-2022" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[12px] tracking-wide", children: "受付時間：15:00 - 24:00" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "メールアドレス" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "info@masquerade-komatsu.com" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "営業許可番号" }),
                /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: [
                  "石川県公安委員会許可",
                  /* @__PURE__ */ jsx("br", {}),
                  "第461234567890号"
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "販売・サービス内容" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-6", children: [
            /* @__PURE__ */ jsx("h4", { className: "font-serif text-[#d4af37] text-[16px] mb-4 tracking-wide", children: "提供サービス" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-4", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 店内でのお食事・お酒の提供" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• ホステスによる接客サービス" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• カラオケ・エンターテインメントサービス" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 個室・VIPルームの提供" })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "料金・お支払い方法" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
              /* @__PURE__ */ jsx(CreditCard, { size: 20, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] tracking-wide", children: "お支払い方法" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h5", { className: "font-serif text-white/90 text-[14px] mb-3 tracking-wide", children: "現金でのお支払い" }),
                /* @__PURE__ */ jsxs("ul", { className: "space-y-1 ml-4", children: [
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• 日本円のみ受付" }),
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• お会計時に一括払い" })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h5", { className: "font-serif text-white/90 text-[14px] mb-3 tracking-wide", children: "クレジットカード" }),
                /* @__PURE__ */ jsxs("ul", { className: "space-y-1 ml-4", children: [
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• VISA、MasterCard、JCB" }),
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• American Express、Diners" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-4", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide", children: [
              "※ 料金は税込価格です。サービス料・チャージは別途加算されます。",
              /* @__PURE__ */ jsx("br", {}),
              "※ 料金の詳細については、ご来店時またはお電話にてお問い合わせください。"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "サービス提供時期" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
              /* @__PURE__ */ jsx(Truck, { size: 20, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] tracking-wide", children: "提供スケジュール" })
            ] }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-3 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• サービス提供：ご来店と同時に開始" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 営業時間：20:00 - 3:00（ラストオーダー：2:30）" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 定休日：日曜日" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 予約制：推奨（当日受付も可能）" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "お申込み・契約について" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxs("ul", { className: "space-y-3 ml-6", children: [
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• ご予約は電話・メールで承ります" }),
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• ご来店時に身分証明書の確認をお願いする場合があります" }),
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• サービス契約はご入店をもって成立いたします" }),
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 満20歳未満の方のご入店・ご利用はお断りいたします" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "キャンセル・返金について" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
              /* @__PURE__ */ jsx(RefreshCw, { size: 20, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] tracking-wide", children: "キャンセルポリシー" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-6", children: /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h5", { className: "font-serif text-[#d4af37] text-[14px] mb-2 tracking-wide", children: "ご予約のキャンセル" }),
                /* @__PURE__ */ jsxs("ul", { className: "space-y-1 ml-4", children: [
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• 当日キャンセル：キャンセル料50%" }),
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• 前日19:00以降のキャンセル：キャンセル料30%" }),
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• 前日19:00までのキャンセル：キャンセル料なし" })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h5", { className: "font-serif text-[#d4af37] text-[14px] mb-2 tracking-wide", children: "返金について" }),
                /* @__PURE__ */ jsxs("ul", { className: "space-y-1 ml-4", children: [
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• サービス提供後の返金は原則として承っておりません" }),
                  /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[12px] tracking-wide", children: "• 当店都合によるサービス中止の場合は全額返金いたします" })
                ] })
              ] })
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "お問い合わせ先" }),
          /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
              /* @__PURE__ */ jsx(Phone, { size: 24, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-[#d4af37] text-[18px] tracking-wide", children: "お困りの際はお気軽にご連絡ください" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
              /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h5", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "電話でのお問い合わせ" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-[#d4af37] text-[20px] font-bold tracking-wide", children: "0761-20-2022" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[12px] tracking-wide", children: "受付時間：15:00 - 24:00（土曜日も対応）" })
              ] }) }),
              /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h5", { className: "font-serif text-white text-[16px] mb-2 tracking-wide", children: "メールでのお問い合わせ" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-[#d4af37] text-[16px] tracking-wide", children: "info@masquerade-komatsu.com" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[12px] tracking-wide", children: "24時間受付（返信は営業時間内）" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "border-t border-[#d4af37]/20 pt-6 mt-6", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide text-center", children: [
              "特定商取引法に関するお問い合わせ、ご相談、苦情等については、 上記連絡先までお気軽にご連絡ください。",
              /* @__PURE__ */ jsx("br", {}),
              "お客様に安心してご利用いただけるよう、誠意をもって対応させていただきます。"
            ] }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 pt-8 border-t border-[#d4af37]/20 text-center", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "制定日：2024年1月1日" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "最終改定日：2025年1月1日" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[#d4af37] text-[16px] tracking-wider mt-4", children: "MASQUERADE" })
      ] }) })
    ] })
  ] });
}
const page$5 = UNSAFE_withComponentProps(function WrappedPage2(props) {
  return /* @__PURE__ */ jsx(RootLayout, {
    children: /* @__PURE__ */ jsx(CommercePage, {
      ...props
    })
  });
});
const route2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: page$5
}, Symbol.toStringTag, { value: "Module" }));
function NewsPage() {
  const newsData = [{
    id: 1,
    date: "2025-01-15",
    category: "お知らせ",
    title: "新年営業開始のご案内",
    summary: "1月5日より通常営業を開始いたします。新年もより一層のサービス向上に努めて参ります。",
    content: "新年あけましておめでとうございます。MASQUERADEは1月5日より通常営業を開始いたしました。本年もお客様にご満足いただける上質なサービスをご提供できるよう、スタッフ一同努力して参ります。何卒よろしくお願い申し上げます。",
    isImportant: true
  }, {
    id: 2,
    date: "2024-12-28",
    category: "イベント",
    title: "年末年始休業のお知らせ",
    summary: "12月30日〜1月4日まで年末年始休業とさせていただきます。",
    content: "誠に勝手ながら、12月30日（土）〜1月4日（木）まで年末年始休業とさせていただきます。1月5日（金）より通常営業を再開いたします。ご不便をおかけいたしますが、何卒ご理解のほどよろしくお願いいたします。",
    isImportant: true
  }, {
    id: 3,
    date: "2024-12-20",
    category: "キャンペーン",
    title: "クリスマス特別企画のご案内",
    summary: "12月24日・25日にクリスマス特別企画を開催いたします。",
    content: "クリスマスの特別な夜を演出する企画をご用意いたしました。期間中は特別なお料理とサービスでお客様をおもてなしいたします。詳細はお電話にてお問い合わせください。",
    isImportant: false
  }, {
    id: 4,
    date: "2024-12-10",
    category: "採用",
    title: "ホステス・ボーイ募集中",
    summary: "新しい仲間を募集しています。未経験の方も歓迎いたします。",
    content: "MASQUERADEでは一緒に働く仲間を募集しています。ホステス・ボーイともに未経験の方も大歓迎です。充実した研修制度でしっかりとサポートいたします。詳細は採用ページをご覧ください。",
    isImportant: false
  }, {
    id: 5,
    date: "2024-11-28",
    category: "お知らせ",
    title: "営業時間変更のお知らせ",
    summary: "12月より営業時間を一部変更いたします。",
    content: "お客様により快適にお過ごしいただくため、12月1日より営業時間を20:00-3:00に変更いたします。ラストオーダーは2:30となります。ご理解のほどよろしくお願いいたします。",
    isImportant: false
  }, {
    id: 6,
    date: "2024-11-15",
    category: "設備",
    title: "VIP個室リニューアル完了",
    summary: "VIP個室の内装をリニューアルいたしました。",
    content: "お客様により上質な時間をお過ごしいただくため、VIP個室の内装をリニューアルいたしました。より落ち着いた空間でプライベートなひとときをお楽しみください。",
    isImportant: false
  }];
  const categories = ["全て", "お知らせ", "イベント", "キャンペーン", "採用", "設備"];
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-16", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("a", { href: "/", className: "inline-flex items-center gap-2 px-6 py-3 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-lg hover:bg-[#d4af37] hover:border-[#d4af37] group transition-all duration-300", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 16, className: "text-[#d4af37] group-hover:text-black transition-colors duration-300" }),
        /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] group-hover:text-black text-[14px] tracking-wide transition-colors duration-300", children: "トップページに戻る" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-24 h-[1px] bg-[#d4af37] mx-auto mb-6" }),
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4", children: "NEWS & INFORMATION" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/70 tracking-wide", children: "お知らせ・最新情報" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-20", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-12", children: /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-4 justify-center", children: categories.map((category, index) => /* @__PURE__ */ jsx("button", { className: `px-6 py-2 border font-serif text-[14px] tracking-wide transition-all duration-300 ${index === 0 ? "bg-[#d4af37] text-black border-[#d4af37]" : "text-[#d4af37] border-[#d4af37]/50 hover:bg-[#d4af37]/10 hover:border-[#d4af37]"}`, children: category }, index)) }) }),
      /* @__PURE__ */ jsxs("div", { className: "mb-16", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-8 text-center", children: "重要なお知らせ" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-6", children: newsData.filter((news) => news.isImportant).map((news) => /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-r from-[#2a241a] to-[#1a1a1a] border border-[#d4af37] p-8 hover:border-[#d4af37]/80 transition-all duration-300", children: [
          /* @__PURE__ */ jsx("div", { className: "flex flex-col lg:flex-row lg:items-center gap-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Calendar, { size: 16, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("span", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: news.date })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "px-3 py-1 bg-[#d4af37]/20 border border-[#d4af37]/50 rounded", children: /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] text-[12px] tracking-wide", children: news.category }) }),
            /* @__PURE__ */ jsx("div", { className: "px-3 py-1 bg-red-500/20 border border-red-500/50 rounded", children: /* @__PURE__ */ jsx("span", { className: "font-serif text-red-400 text-[12px] tracking-wide", children: "重要" }) })
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4", children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-white tracking-wide mb-4", children: news.title }),
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[16px] leading-[1.6] tracking-wide", children: news.content })
          ] })
        ] }, news.id)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-8 text-center", children: "全てのお知らせ" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-6", children: newsData.map((news) => /* @__PURE__ */ jsx("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 hover:border-[#d4af37]/40 transition-all duration-300 group", children: /* @__PURE__ */ jsxs("div", { className: "p-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Calendar, { size: 16, className: "text-[#d4af37]" }),
                /* @__PURE__ */ jsx("span", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: news.date })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded", children: /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] text-[12px] tracking-wide", children: news.category }) }),
              news.isImportant && /* @__PURE__ */ jsx("div", { className: "px-3 py-1 bg-red-500/10 border border-red-500/30 rounded", children: /* @__PURE__ */ jsx("span", { className: "font-serif text-red-400 text-[12px] tracking-wide", children: "重要" }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-[#d4af37] group-hover:text-[#b8941f] transition-colors duration-300", children: [
              /* @__PURE__ */ jsx("span", { className: "font-serif text-[14px] tracking-wide", children: "詳細を見る" }),
              /* @__PURE__ */ jsx(ChevronRight, { size: 16 })
            ] })
          ] }),
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white tracking-wide mb-4 group-hover:text-[#d4af37] transition-colors duration-300", children: news.title }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-white/70 text-[14px] leading-[1.6] tracking-wide", children: news.summary })
        ] }) }, news.id)) }),
        /* @__PURE__ */ jsx("div", { className: "mt-16 flex justify-center", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("button", { className: "px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] font-serif text-[14px] tracking-wide hover:bg-[#d4af37]/10 transition-all duration-300", children: "← 前へ" }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx("button", { className: "px-4 py-2 bg-[#d4af37] text-black font-serif text-[14px] tracking-wide", children: "1" }),
            /* @__PURE__ */ jsx("button", { className: "px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] font-serif text-[14px] tracking-wide hover:bg-[#d4af37]/10 transition-all duration-300", children: "2" }),
            /* @__PURE__ */ jsx("button", { className: "px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] font-serif text-[14px] tracking-wide hover:bg-[#d4af37]/10 transition-all duration-300", children: "3" })
          ] }),
          /* @__PURE__ */ jsx("button", { className: "px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] font-serif text-[14px] tracking-wide hover:bg-[#d4af37]/10 transition-all duration-300", children: "次へ →" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-20 text-center", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-6", children: "最新情報のお問い合わせ" }),
        /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/90 text-[16px] tracking-wide leading-relaxed mb-6", children: [
          "最新のイベント情報やキャンペーンについては、",
          /* @__PURE__ */ jsx("br", {}),
          "お電話にてお気軽にお問い合わせください。"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsx("a", { href: "tel:0761-20-2022", className: "inline-block px-8 py-3 bg-[#d4af37] text-black font-serif font-bold text-[16px] tracking-wider hover:bg-[#b8941f] transition-all duration-300", children: "0761-20-2022" }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "受付時間：15:00 - 24:00" })
        ] })
      ] }) })
    ] })
  ] });
}
const page$4 = UNSAFE_withComponentProps(function WrappedPage3(props) {
  return /* @__PURE__ */ jsx(RootLayout, {
    children: /* @__PURE__ */ jsx(NewsPage, {
      ...props
    })
  });
});
const route3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: page$4
}, Symbol.toStringTag, { value: "Module" }));
function PrivacyPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black", children: [
    /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-50 bg-black backdrop-blur-md border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center h-[80px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-shrink-0", children: [
        /* @__PURE__ */ jsx("div", { className: "font-serif font-bold text-[24px] text-[#d4af37] tracking-wider", children: "MASQUERADE" }),
        /* @__PURE__ */ jsx("div", { className: "text-[10px] text-white/60 tracking-[0.2em] mt-1", children: "KOMATSU" })
      ] }),
      /* @__PURE__ */ jsxs("a", { href: "/", className: "flex items-center gap-2 px-6 py-3 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-lg hover:bg-[#d4af37] hover:border-[#d4af37] group transition-all duration-300", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 16, className: "text-[#d4af37] group-hover:text-black transition-colors duration-300" }),
        /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] group-hover:text-black text-[14px] tracking-wide transition-colors duration-300", children: "トップページに戻る" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-16", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "w-24 h-[1px] bg-[#d4af37] mx-auto mb-6" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4", children: "PRIVACY POLICY" }),
      /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/70 tracking-wide", children: "個人情報保護方針" })
    ] }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-[1000px] mx-auto px-6 md:px-12 lg:px-20 py-20", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-12", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ jsx(Shield, { size: 24, className: "text-[#d4af37]" }),
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider", children: "基本方針" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/90 text-[16px] leading-[1.8] tracking-wide", children: "MASQUERADE（以下「当店」といいます）は、お客様の個人情報保護の重要性を認識し、 個人情報の保護に関する法律および関連する法令等を遵守し、 お客様の個人情報を適切に取り扱うことをお約束いたします。" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "1. 個人情報の定義" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide", children: "本プライバシーポリシーにおいて「個人情報」とは、個人情報保護法に規定される個人情報を指し、 生存する個人に関する情報であって、当該情報に含まれる氏名、電話番号、メールアドレス、 その他の記述等により特定の個人を識別できるもの、 および個人識別符号が含まれる情報を指します。" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "2. 個人情報の収集" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide mb-4", children: "当店では、以下の場合に個人情報を収集させていただきます：" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• ご予約をいただく際の氏名、電話番号等" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• お問い合わせをいただく際のメールアドレス、氏名等" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• アンケートにご協力いただく際の情報" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• その他サービス提供に必要な情報" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "3. 個人情報の利用目的" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide mb-4", children: "当店は、収集した個人情報を以下の目的で利用いたします：" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• ご予約の確認・変更・キャンセルのご連絡" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• サービス提供およびアフターサービス" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• お問い合わせへの対応" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 新サービスやイベントのご案内（同意をいただいた場合のみ）" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• サービス向上のための統計データ作成" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "4. 個人情報の管理" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide", children: "当店は、個人情報の漏洩、滅失、毀損を防止するため、必要かつ適切な安全管理措置を講じ、 従業員および委託先に対して必要かつ適切な監督を行います。 個人情報は、利用目的達成後、適切な方法で廃棄いたします。" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "5. 第三者への提供" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide mb-4", children: "当店は、以下の場合を除き、個人情報を第三者に提供することはありません：" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• お客様の同意をいただいた場合" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 法令に基づく場合" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 人の生命、身体または財産の保護のために必要がある場合" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "6. お客様の権利" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide mb-4", children: "お客様は、当店が保有する個人情報について、以下の権利を有しています：" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 個人情報の開示請求" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 個人情報の訂正・追加・削除の請求" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 個人情報の利用停止・消去の請求" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 第三者提供の停止請求" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide mt-4", children: "※ 請求の際は、ご本人確認のため身分証明書の提示をお願いする場合があります。" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "7. お問い合わせ窓口" }),
          /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-6", children: /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Eye, { size: 20, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[16px] tracking-wide", children: "個人情報保護責任者：店長 田中" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(FileText, { size: 20, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[16px] tracking-wide", children: "電話：0761-20-2022" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Lock, { size: 20, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[16px] tracking-wide", children: "メール：privacy@masquerade-komatsu.com" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "border-t border-[#d4af37]/20 pt-4 mt-4", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide", children: [
              "受付時間：平日 15:00 - 24:00（土曜日も対応）",
              /* @__PURE__ */ jsx("br", {}),
              "個人情報に関するお問い合わせは、上記連絡先までお願いいたします。"
            ] }) })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 pt-8 border-t border-[#d4af37]/20 text-center", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "制定日：2024年1月1日" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "最終改定日：2025年1月1日" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[#d4af37] text-[16px] tracking-wider mt-4", children: "MASQUERADE" })
      ] }) })
    ] })
  ] });
}
const page$3 = UNSAFE_withComponentProps(function WrappedPage4(props) {
  return /* @__PURE__ */ jsx(RootLayout, {
    children: /* @__PURE__ */ jsx(PrivacyPage, {
      ...props
    })
  });
});
const route4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: page$3
}, Symbol.toStringTag, { value: "Module" }));
function RecruitPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-16", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("a", { href: "/", className: "inline-flex items-center gap-2 px-6 py-3 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-lg hover:bg-[#d4af37] hover:border-[#d4af37] group transition-all duration-300", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 16, className: "text-[#d4af37] group-hover:text-black transition-colors duration-300" }),
        /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] group-hover:text-black text-[14px] tracking-wide transition-colors duration-300", children: "トップページに戻る" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-24 h-[1px] bg-[#d4af37] mx-auto mb-6" }),
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4", children: "RECRUIT" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/70 tracking-wide", children: "採用情報・求人案内" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(RecruitSection, {})
  ] });
}
const page$2 = UNSAFE_withComponentProps(function WrappedPage5(props) {
  return /* @__PURE__ */ jsx(RootLayout, {
    children: /* @__PURE__ */ jsx(RecruitPage, {
      ...props
    })
  });
});
const route5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: page$2
}, Symbol.toStringTag, { value: "Module" }));
function StoreInfoPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-16", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("a", { href: "/", className: "inline-flex items-center gap-2 px-6 py-3 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-lg hover:bg-[#d4af37] hover:border-[#d4af37] group transition-all duration-300", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 16, className: "text-[#d4af37] group-hover:text-black transition-colors duration-300" }),
        /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] group-hover:text-black text-[14px] tracking-wide transition-colors duration-300", children: "トップページに戻る" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-24 h-[1px] bg-[#d4af37] mx-auto mb-6" }),
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4", children: "STORE INFORMATION" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/70 tracking-wide", children: "店舗概要・基本情報" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-20", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-20", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-[28px] text-[#d4af37] tracking-wider mb-8", children: "基本情報" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsx("div", { className: "border-b border-white/10 pb-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx(MapPin, { size: 20, className: "text-[#d4af37]" }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white mb-2 tracking-wide", children: "所在地" }),
                /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[16px] leading-[1.6] tracking-wide", children: [
                  "〒923-0336",
                  /* @__PURE__ */ jsx("br", {}),
                  "石川県小松市土居原町 199",
                  /* @__PURE__ */ jsx("br", {}),
                  "VILLAビル 3F"
                ] }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-[14px] text-white/60 mt-2 tracking-wide", children: "JR小松駅より徒歩5分" })
              ] })
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "border-b border-white/10 pb-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx(Clock, { size: 20, className: "text-[#d4af37]" }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white mb-2 tracking-wide", children: "営業時間" }),
                /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[16px] leading-[1.6] tracking-wide", children: [
                  "20:00 - 3:00",
                  /* @__PURE__ */ jsx("br", {}),
                  "（ラストオーダー 2:30）"
                ] }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-[14px] text-white/60 mt-2 tracking-wide", children: "定休日：日曜日" })
              ] })
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "border-b border-white/10 pb-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx(Phone, { size: 20, className: "text-[#d4af37]" }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white mb-2 tracking-wide", children: "電話番号" }),
                /* @__PURE__ */ jsx("a", { href: "tel:0761-20-2022", className: "font-serif text-white/80 text-[16px] hover:text-[#d4af37] transition-colors duration-300 tracking-wide", children: "0761-20-2022" }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-[14px] text-white/60 mt-2 tracking-wide", children: "受付時間：15:00 - 24:00" })
              ] })
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "border-b border-white/10 pb-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx(Mail, { size: 20, className: "text-[#d4af37]" }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white mb-2 tracking-wide", children: "メールアドレス" }),
                /* @__PURE__ */ jsx("a", { href: "mailto:info@masquerade-komatsu.com", className: "font-serif text-white/80 text-[16px] hover:text-[#d4af37] transition-colors duration-300 tracking-wide", children: "info@masquerade-komatsu.com" })
              ] })
            ] }) }),
            /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx(Users, { size: 20, className: "text-[#d4af37]" }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white mb-2 tracking-wide", children: "店舗規模" }),
                /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[16px] leading-[1.6] tracking-wide", children: [
                  "総席数：30席",
                  /* @__PURE__ */ jsx("br", {}),
                  "カウンター席・ボックス席",
                  /* @__PURE__ */ jsx("br", {}),
                  "VIP個室完備"
                ] })
              ] })
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-[28px] text-[#d4af37] tracking-wider mb-8", children: "店舗の特徴" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsx(Star, { size: 24, className: "text-[#d4af37]" }),
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wide", children: "高級感溢れる内装" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.6] tracking-wide", children: "ヨーロッパ調の上品なインテリアで統一された店内。 落ち着いた照明と上質な家具が、特別な時間を演出します。" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsx(Shield, { size: 24, className: "text-[#d4af37]" }),
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wide", children: "完全個室対応" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.6] tracking-wide", children: "プライベートな時間をお過ごしいただけるVIP個室を完備。 重要なお客様との接待やプライベートな集まりに最適です。" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsx(Award, { size: 24, className: "text-[#d4af37]" }),
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wide", children: "厳選されたサービス" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.6] tracking-wide", children: "一流のホステスによる心のこもったおもてなしと、 上質なお酒・お料理で至福のひとときをお約束いたします。" })
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "mb-20", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-6 text-center", children: "営業許可・認証情報" }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white mb-4 tracking-wide", children: "営業許可証" }),
            /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: [
              "石川県公安委員会許可番号",
              /* @__PURE__ */ jsx("br", {}),
              "第461234567890号"
            ] }),
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[12px] mt-2 tracking-wide", children: "風俗営業許可証取得済み" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-[18px] text-white mb-4 tracking-wide", children: "食品衛生許可" }),
            /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: [
              "小松保健所",
              /* @__PURE__ */ jsx("br", {}),
              "食品営業許可証取得済み"
            ] }),
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[12px] mt-2 tracking-wide", children: "許可番号：15食第2345号" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "border-t border-[#d4af37]/20 mt-6 pt-6 text-center", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide", children: [
          "当店は関連法令を遵守し、適切な営業許可を取得して営業しております。",
          /* @__PURE__ */ jsx("br", {}),
          "お客様に安心してご利用いただけるよう、法令遵守と安全な営業を心がけております。"
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "mb-20", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-[28px] text-[#d4af37] tracking-wider mb-8 text-center", children: "アクセス情報" }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-white mb-6 tracking-wide", children: "電車でのアクセス" }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsx("div", { className: "w-6 h-6 bg-[#d4af37] rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "text-black text-[10px] font-bold", children: "1" }) }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "JR小松駅（西口）より徒歩5分" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsx("div", { className: "w-6 h-6 bg-[#d4af37] rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "text-black text-[10px] font-bold", children: "2" }) }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "駅前商店街を直進、左手にVILLAビル" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-white mb-6 tracking-wide", children: "お車でのアクセス" }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsx("div", { className: "w-6 h-6 bg-[#d4af37] rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "text-black text-[10px] font-bold", children: "1" }) }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "北陸自動車道 小松ICより車で10分" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsx("div", { className: "w-6 h-6 bg-[#d4af37] rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "text-black text-[10px] font-bold", children: "2" }) }),
                /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "専用駐車場完備（10台まで無料）" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-8 p-6 bg-[#1a1a1a] border border-[#d4af37]/20", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/70 text-[14px] text-center leading-[1.6] tracking-wide", children: [
          "※ お車でお越しの際は、代行運転サービスのご利用をお勧めいたします。",
          /* @__PURE__ */ jsx("br", {}),
          "提携代行業者をご紹介させていただくことも可能です。"
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37] p-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider mb-6", children: "お問い合わせ" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/90 text-[16px] tracking-wide leading-relaxed mb-6", children: "ご不明な点やご相談がございましたら、お気軽にお問い合わせください。" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsx("a", { href: "tel:0761-20-2022", className: "inline-block px-8 py-3 bg-[#d4af37] text-black font-serif font-bold text-[16px] tracking-wider hover:bg-[#b8941f] transition-all duration-300", children: "0761-20-2022" }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "受付時間：15:00 - 24:00" })
        ] })
      ] }) })
    ] })
  ] });
}
const page$1 = UNSAFE_withComponentProps(function WrappedPage6(props) {
  return /* @__PURE__ */ jsx(RootLayout, {
    children: /* @__PURE__ */ jsx(StoreInfoPage, {
      ...props
    })
  });
});
const route6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: page$1
}, Symbol.toStringTag, { value: "Module" }));
function TermsPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black", children: [
    /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-50 bg-black backdrop-blur-md border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center h-[80px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-shrink-0", children: [
        /* @__PURE__ */ jsx("div", { className: "font-serif font-bold text-[24px] text-[#d4af37] tracking-wider", children: "MASQUERADE" }),
        /* @__PURE__ */ jsx("div", { className: "text-[10px] text-white/60 tracking-[0.2em] mt-1", children: "KOMATSU" })
      ] }),
      /* @__PURE__ */ jsxs("a", { href: "/", className: "flex items-center gap-2 px-6 py-3 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-lg hover:bg-[#d4af37] hover:border-[#d4af37] group transition-all duration-300", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 16, className: "text-[#d4af37] group-hover:text-black transition-colors duration-300" }),
        /* @__PURE__ */ jsx("span", { className: "font-serif text-[#d4af37] group-hover:text-black text-[14px] tracking-wide transition-colors duration-300", children: "トップページに戻る" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border-b border-[#d4af37]/20", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-16", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "w-24 h-[1px] bg-[#d4af37] mx-auto mb-6" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4", children: "TERMS OF SERVICE" }),
      /* @__PURE__ */ jsx("p", { className: "font-serif text-[16px] text-white/70 tracking-wide", children: "ご利用規約" })
    ] }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-[1000px] mx-auto px-6 md:px-12 lg:px-20 py-20", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-12", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ jsx(FileText, { size: 24, className: "text-[#d4af37]" }),
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-[24px] text-[#d4af37] tracking-wider", children: "はじめに" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/90 text-[16px] leading-[1.8] tracking-wide", children: "本規約は、MASQUERADE（以下「当店」といいます）が提供するサービスをご利用いただく際の条件を定めたものです。 当店をご利用になる前に、必ずお読みいただき、同意の上でご来店ください。" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "1. 適用範囲" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide", children: "本規約は、お客様と当店との間の一切の関係に適用されるものとします。 当店は本規約のほか、ご利用にあたってのルール等、各種の定め（以下「個別規定」といいます）をすることがあります。 これら個別規定はその名称のいかんに関わらず、本規約の一部を構成するものとします。" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "2. ご利用資格" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "bg-[#d4af37]/5 border border-[#d4af37]/20 p-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsx(AlertTriangle, { size: 20, className: "text-[#d4af37]" }),
                /* @__PURE__ */ jsx("h4", { className: "font-serif text-[#d4af37] text-[16px] tracking-wide", children: "重要：年齢制限" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "font-serif text-white/90 text-[16px] leading-[1.7] tracking-wide font-bold", children: "当店は20歳未満の方のご入店を固くお断りしております。" })
            ] }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-3 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 満20歳以上であること" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 身分証明書の提示に応じられること" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 本規約および当店のルールを遵守できること" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 反社会的勢力に属さない、または関係のない方" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "3. 営業時間・ご予約について" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
              /* @__PURE__ */ jsx(Clock, { size: 20, className: "text-[#d4af37]" }),
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-white text-[16px] tracking-wide", children: "営業時間" })
            ] }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 営業時間：20:00 - 3:00（ラストオーダー：2:30）" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 定休日：日曜日" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• ご予約受付：15:00 - 24:00" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 当日のご予約も承っておりますが、満席の場合はお断りする場合があります" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "4. 料金・お支払いについて" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("ul", { className: "space-y-3 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• セット料金には指名料・サービス料を含みます" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 延長料金は30分単位で計算いたします" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• お支払いは現金またはクレジットカードでお願いいたします" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• タクシー代のお立替えは事前にご相談ください" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/80 text-[14px] tracking-wide", children: "• 料金は予告なく変更する場合があります" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "bg-[#1a1a1a] border border-[#d4af37]/20 p-4 mt-4", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide", children: "※ 詳細な料金については、ご来店時またはお電話にてお問い合わせください。" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "5. 禁止事項" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide mb-4", children: "以下の行為は固く禁止いたします：" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-6", children: [
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• スタッフへの過度な身体接触やセクシャルハラスメント" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 店内での写真・動画撮影（許可なく）" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• スタッフの連絡先の交換やプライベートでの交際の強要" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 他のお客様への迷惑行為" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 酒類の過度な摂取による迷惑行為" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 店舗設備の損壊・汚損" }),
              /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• その他、当店が不適切と判断する行為" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "6. 損害賠償" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide", children: "お客様が禁止事項に該当する行為により当店に損害を与えた場合、 その損害について賠償していただく場合があります。 また、設備等を破損された場合は、修理費用または交換費用をご負担いただきます。" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "7. プライバシーの保護" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide", children: "当店では、お客様のプライバシーを厳格に保護いたします。 ご来店いただいたお客様の情報や店内での行動について、 第三者に開示・漏洩することは一切ありません。 個人情報の取扱いについては、別途定める個人情報保護方針に従います。" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-8", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "8. 免責事項" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxs("ul", { className: "space-y-2 ml-6", children: [
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• 天災地変等の不可抗力による営業停止・変更について" }),
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• お客様の個人の嗜好に関するサービス内容への不満について" }),
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• お客様間でのトラブルについて" }),
            /* @__PURE__ */ jsx("li", { className: "font-serif text-white/70 text-[14px] tracking-wide", children: "• お客様の所有物の紛失・盗難について（ただし、当店の故意・重過失による場合を除く）" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6", children: "9. 規約の変更" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-white/80 text-[14px] leading-[1.7] tracking-wide", children: "当店は、必要と判断した場合には、お客様に通知することなくいつでも本規約を変更することができるものとします。 なお、本規約の変更後、本サービスの利用を開始した場合には、 当該お客様は変更後の規約に同意したものとみなします。" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-16", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37]/20 p-8", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-[20px] text-[#d4af37] tracking-wider mb-6 text-center", children: "規約に関するお問い合わせ" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4 text-center", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3", children: [
            /* @__PURE__ */ jsx(Users, { size: 20, className: "text-[#d4af37]" }),
            /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[16px] tracking-wide", children: "店舗責任者：店長 田中" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3", children: [
            /* @__PURE__ */ jsx(FileText, { size: 20, className: "text-[#d4af37]" }),
            /* @__PURE__ */ jsx("span", { className: "font-serif text-white/90 text-[16px] tracking-wide", children: "電話：0761-20-2022" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "border-t border-[#d4af37]/20 pt-4 mt-4", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-white/70 text-[12px] leading-[1.6] tracking-wide", children: [
            "受付時間：15:00 - 24:00（土曜日も対応）",
            /* @__PURE__ */ jsx("br", {}),
            "規約に関するご不明な点は、お気軽にお問い合わせください。"
          ] }) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 pt-8 border-t border-[#d4af37]/20 text-center", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "制定日：2024年1月1日" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-white/60 text-[14px] tracking-wide", children: "最終改定日：2025年1月1日" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-[#d4af37] text-[16px] tracking-wider mt-4", children: "MASQUERADE" })
      ] }) })
    ] })
  ] });
}
const page = UNSAFE_withComponentProps(function WrappedPage7(props) {
  return /* @__PURE__ */ jsx(RootLayout, {
    children: /* @__PURE__ */ jsx(TermsPage, {
      ...props
    })
  });
});
const route7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: page
}, Symbol.toStringTag, { value: "Module" }));
async function loader({
  params
}) {
  const matches = await fg("src/**/page.{js,jsx,ts,tsx}");
  return {
    path: `/${params["*"]}`,
    pages: matches.sort((a, b) => a.length - b.length).map((match) => {
      const url = match.replace("src/app", "").replace(/\/page\.(js|jsx|ts|tsx)$/, "") || "/";
      const path = url.replaceAll("[", "").replaceAll("]", "");
      const displayPath = path === "/" ? "Homepage" : path;
      return {
        url,
        path: displayPath
      };
    })
  };
}
const notFound = UNSAFE_withComponentProps(function CreateDefaultNotFoundPage({
  loaderData
}) {
  const [siteMap, setSitemap] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (typeof window !== "undefined" && window.parent && window.parent !== window) {
      const handler = (event) => {
        if (event.data.type === "sandbox:sitemap") {
          window.removeEventListener("message", handler);
          setSitemap(event.data.sitemap);
        }
      };
      window.parent.postMessage({
        type: "sandbox:sitemap"
      }, "*");
      window.addEventListener("message", handler);
      return () => {
        window.removeEventListener("message", handler);
      };
    }
  }, []);
  const missingPath = loaderData.path.replace(/^\//, "");
  const existingRoutes = loaderData.pages.map((page2) => ({
    path: page2.path,
    url: page2.url
  }));
  const handleBack = () => {
    navigate("/");
  };
  const handleSearch = (value) => {
    if (!siteMap) {
      const path = `/${value}`;
      navigate(path);
    } else {
      navigate(value);
    }
  };
  const handleCreatePage = useCallback(() => {
    window.parent.postMessage({
      type: "sandbox:web:create",
      path: missingPath,
      view: "web"
    }, "*");
  }, [missingPath]);
  return /* @__PURE__ */ jsxs("div", {
    className: "flex sm:w-full w-screen sm:min-w-[850px] flex-col",
    children: [/* @__PURE__ */ jsxs("div", {
      className: "flex w-full items-center gap-2 p-5",
      children: [/* @__PURE__ */ jsx("button", {
        type: "button",
        onClick: handleBack,
        className: "flex items-center justify-center w-10 h-10 rounded-md",
        children: /* @__PURE__ */ jsxs("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 18 18",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          "aria-label": "Back",
          role: "img",
          children: [/* @__PURE__ */ jsx("path", {
            d: "M8.5957 2.65435L2.25005 9L8.5957 15.3457",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }), /* @__PURE__ */ jsx("path", {
            d: "M2.25007 9L15.75 9",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          })]
        })
      }), /* @__PURE__ */ jsxs("div", {
        className: "flex flex-row divide-x divide-gray-200 rounded-[8px] h-8 w-[300px] border border-gray-200 bg-gray-50 text-gray-500",
        children: [/* @__PURE__ */ jsx("div", {
          className: "flex items-center px-[14px] py-[5px]",
          children: /* @__PURE__ */ jsx("span", {
            children: "/"
          })
        }), /* @__PURE__ */ jsx("div", {
          className: "flex items-center min-w-0",
          children: /* @__PURE__ */ jsx("p", {
            className: "border-0 bg-transparent px-3 py-2 focus:outline-none truncate max-w-[300px]",
            style: {
              minWidth: 0
            },
            title: missingPath,
            children: missingPath
          })
        })]
      })]
    }), /* @__PURE__ */ jsxs("div", {
      className: "flex flex-grow flex-col items-center justify-center pt-[100px] text-center gap-[20px]",
      children: [/* @__PURE__ */ jsx("h1", {
        className: "text-4xl font-medium text-gray-900 px-2",
        children: "Uh-oh! This page doesn't exist (yet)."
      }), /* @__PURE__ */ jsxs("p", {
        className: "pt-4 pb-12 px-2 text-gray-500",
        children: ['Looks like "', /* @__PURE__ */ jsxs("span", {
          className: "font-bold",
          children: ["/", missingPath]
        }), `" isn't part of your project. But no worries, you've got options!`]
      }), /* @__PURE__ */ jsx("div", {
        className: "px-[20px] w-full",
        children: /* @__PURE__ */ jsxs("div", {
          className: "flex flex-row justify-center items-center w-full max-w-[800px] mx-auto border border-gray-200 rounded-lg p-[20px] mb-[40px] gap-[20px]",
          children: [/* @__PURE__ */ jsxs("div", {
            className: "flex flex-col gap-[5px] items-start self-start w-1/2",
            children: [/* @__PURE__ */ jsx("p", {
              className: "text-sm text-black text-left",
              children: "Build it from scratch"
            }), /* @__PURE__ */ jsxs("p", {
              className: "text-sm text-gray-500 text-left",
              children: ['Create a new page to live at "', /* @__PURE__ */ jsxs("span", {
                children: ["/", missingPath]
              }), '"']
            })]
          }), /* @__PURE__ */ jsx("div", {
            className: "flex flex-row items-center justify-end w-1/2",
            children: /* @__PURE__ */ jsx("button", {
              type: "button",
              className: "bg-black text-white px-[10px] py-[5px] rounded-md",
              onClick: () => handleCreatePage(),
              children: "Create Page"
            })
          })]
        })
      }), /* @__PURE__ */ jsx("div", {
        className: "pb-20 lg:pb-[80px]",
        children: /* @__PURE__ */ jsx("p", {
          className: "flex items-center text-gray-500",
          children: "Check out all your project's routes here ↓"
        })
      }), siteMap ? /* @__PURE__ */ jsx("div", {
        className: "flex flex-col justify-center items-center w-full px-[50px]",
        children: /* @__PURE__ */ jsxs("div", {
          className: "flex flex-col justify-between items-center w-full max-w-[600px] gap-[10px]",
          children: [/* @__PURE__ */ jsx("p", {
            className: "text-sm text-gray-300 pb-[10px] self-start p-4",
            children: "PAGES"
          }), siteMap.webPages?.map((route) => /* @__PURE__ */ jsxs("button", {
            type: "button",
            onClick: () => handleSearch(route.cleanRoute || ""),
            className: "flex flex-row justify-between text-center items-center p-4 rounded-lg bg-white shadow-sm w-full hover:bg-gray-50",
            children: [/* @__PURE__ */ jsx("h3", {
              className: "font-medium text-gray-900",
              children: route.name
            }), /* @__PURE__ */ jsx("p", {
              className: "text-sm text-gray-400",
              children: route.cleanRoute
            })]
          }, route.id))]
        })
      }) : /* @__PURE__ */ jsx("div", {
        className: "flex flex-wrap gap-3 w-full max-w-[80rem] mx-auto pb-5 px-2",
        children: existingRoutes.map((route) => /* @__PURE__ */ jsx("div", {
          className: "flex flex-col flex-grow basis-full sm:basis-[calc(50%-0.375rem)] xl:basis-[calc(33.333%-0.5rem)]",
          children: /* @__PURE__ */ jsxs("div", {
            className: "w-full flex-1 flex flex-col items-center ",
            children: [/* @__PURE__ */ jsx("div", {
              className: "relative w-full max-w-[350px] h-48 sm:h-56 lg:h-64 overflow-hidden rounded-[8px] border border-comeback-gray-75 transition-all group-hover:shadow-md",
              children: /* @__PURE__ */ jsx("button", {
                type: "button",
                onClick: () => handleSearch(route.url.replace(/^\//, "")),
                className: "h-full w-full rounded-[8px] bg-gray-50 bg-cover"
              })
            }), /* @__PURE__ */ jsx("p", {
              className: "pt-3 text-left text-gray-500 w-full max-w-[350px]",
              children: route.path
            })]
          })
        }, route.path))
      })]
    })]
  });
});
const route8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: notFound,
  loader
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-B_tlA4s4.js", "imports": ["/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/index-Cc0c6cei.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": true, "module": "/assets/root-OUAQGsLa.js", "imports": ["/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/index-Cc0c6cei.js", "/assets/index-BBR7LY95.js"], "css": ["/assets/root-BuT9ybA_.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "page": { "id": "page", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/page-BfoasrkJ.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/createLucideIcon-BrlBU1xs.js", "/assets/RecruitSection-CBb_Bqcj.js", "/assets/users-CVsBfQTf.js", "/assets/map-pin-DGTpyCcW.js", "/assets/phone-CBkIfyi5.js", "/assets/calendar-DBvrmUZ-.js", "/assets/star-Clnq0-Ey.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "commerce/page": { "id": "commerce/page", "parentId": "root", "path": "commerce", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/page-CDc0Hobi.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/createLucideIcon-BrlBU1xs.js", "/assets/arrow-left-tfpPdyaK.js", "/assets/phone-CBkIfyi5.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "news/page": { "id": "news/page", "parentId": "root", "path": "news", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/page-B6_9AASC.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/createLucideIcon-BrlBU1xs.js", "/assets/arrow-left-tfpPdyaK.js", "/assets/calendar-DBvrmUZ-.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "privacy/page": { "id": "privacy/page", "parentId": "root", "path": "privacy", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/page-DGtRTuc5.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/createLucideIcon-BrlBU1xs.js", "/assets/arrow-left-tfpPdyaK.js", "/assets/shield-DW7dXLbs.js", "/assets/file-text-Btxc0c9t.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "recruit/page": { "id": "recruit/page", "parentId": "root", "path": "recruit", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/page-CUOkIAs3.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/createLucideIcon-BrlBU1xs.js", "/assets/RecruitSection-CBb_Bqcj.js", "/assets/arrow-left-tfpPdyaK.js", "/assets/phone-CBkIfyi5.js", "/assets/star-Clnq0-Ey.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "store-info/page": { "id": "store-info/page", "parentId": "root", "path": "store-info", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/page-C-qPYDpA.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/createLucideIcon-BrlBU1xs.js", "/assets/arrow-left-tfpPdyaK.js", "/assets/map-pin-DGTpyCcW.js", "/assets/users-CVsBfQTf.js", "/assets/phone-CBkIfyi5.js", "/assets/star-Clnq0-Ey.js", "/assets/shield-DW7dXLbs.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "terms/page": { "id": "terms/page", "parentId": "root", "path": "terms", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/page-COJRnXRR.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js", "/assets/createLucideIcon-BrlBU1xs.js", "/assets/arrow-left-tfpPdyaK.js", "/assets/file-text-Btxc0c9t.js", "/assets/users-CVsBfQTf.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "__create/not-found": { "id": "__create/not-found", "parentId": "root", "path": "*?", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/not-found-OjuWQRH3.js", "imports": ["/assets/index-BBR7LY95.js", "/assets/chunk-ZYFC6VSF-DGpQKR1R.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-8727e984.js", "version": "8727e984", "sri": void 0 };
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "unstable_middleware": false, "unstable_optimizeDeps": false, "unstable_splitRouteModules": false, "unstable_subResourceIntegrity": false, "unstable_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = ["/*?"];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "page": {
    id: "page",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  },
  "commerce/page": {
    id: "commerce/page",
    parentId: "root",
    path: "commerce",
    index: void 0,
    caseSensitive: void 0,
    module: route2
  },
  "news/page": {
    id: "news/page",
    parentId: "root",
    path: "news",
    index: void 0,
    caseSensitive: void 0,
    module: route3
  },
  "privacy/page": {
    id: "privacy/page",
    parentId: "root",
    path: "privacy",
    index: void 0,
    caseSensitive: void 0,
    module: route4
  },
  "recruit/page": {
    id: "recruit/page",
    parentId: "root",
    path: "recruit",
    index: void 0,
    caseSensitive: void 0,
    module: route5
  },
  "store-info/page": {
    id: "store-info/page",
    parentId: "root",
    path: "store-info",
    index: void 0,
    caseSensitive: void 0,
    module: route6
  },
  "terms/page": {
    id: "terms/page",
    parentId: "root",
    path: "terms",
    index: void 0,
    caseSensitive: void 0,
    module: route7
  },
  "__create/not-found": {
    id: "__create/not-found",
    parentId: "root",
    path: "*?",
    index: void 0,
    caseSensitive: void 0,
    module: route8
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
