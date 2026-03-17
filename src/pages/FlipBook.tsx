import { useRef, useState, useEffect, useCallback } from "react";
import HTMLFlipBook from "react-pageflip";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, RotateCw, Home } from "lucide-react";

const TOTAL_STRIPS = 22;

interface ComicPage {
  id: number;
  src: string;
  alt: string;
}

const comicPages: ComicPage[] = Array.from({ length: TOTAL_STRIPS }, (_, i) => ({
  id: i + 2,
  src: `/comics/strip_${String(i + 2).padStart(2, "0")}.jpg`,
  alt: `The Adventures of Ansh — Strip ${i + 2}`,
}));

function useOrientation() {
  const [isPortrait, setIsPortrait] = useState(
    () => window.matchMedia("(orientation: portrait)").matches
  );
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 900);

  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait)");
    const handler = (e: MediaQueryListEvent) => setIsPortrait(e.matches);
    mq.addEventListener("change", handler);
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", onResize);
    return () => {
      mq.removeEventListener("change", handler);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return { isPortrait, isMobile };
}

function RotatePrompt() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#09090b",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        gap: 24,
        padding: 32,
        textAlign: "center",
      }}
    >
      <div style={{ animation: "rockPhone 1.8s ease-in-out infinite", fontSize: 56, lineHeight: 1 }}>
        📱
      </div>
      <div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 20,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}
        >
          Rotate for best experience
        </div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 14,
            color: "#71717a",
            lineHeight: 1.6,
            maxWidth: 260,
          }}
        >
          The Adventures of Ansh is a landscape flipbook. Turn your device sideways for the best view.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          color: "#6366f1",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 500,
        }}
      >
        <RotateCw size={16} />
        Rotate device 90°
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 24,
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: 11,
          color: "#3f3f46",
          letterSpacing: "0.04em",
        }}
      >
        (You can still scroll down to view in portrait)
      </div>
    </div>
  );
}

function StripPage({ page }: { page: ComicPage }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "6px 6px 3px",
          minHeight: 0,
        }}
      >
        {!loaded && !error && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 10,
              color: "#9ca3af",
              fontSize: 13,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                border: "2.5px solid #e5e7eb",
                borderTopColor: "#6366f1",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite",
              }}
            />
            Loading
          </div>
        )}
        {error ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: 16,
              textAlign: "center",
              color: "#9ca3af",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            <div style={{ fontSize: 28 }}>📖</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Strip #{page.id}</div>
            <div style={{ fontSize: 10, color: "#9ca3af", lineHeight: 1.5 }}>
              Place{" "}
              <code style={{ background: "#f3f4f6", padding: "1px 4px", borderRadius: 4, fontSize: 9, color: "#6366f1" }}>
                strip_{String(page.id).padStart(2, "0")}.jpg
              </code>{" "}
              in <code style={{ background: "#f3f4f6", padding: "1px 4px", borderRadius: 4, fontSize: 9, color: "#6366f1" }}>/public/comics/</code>
            </div>
          </div>
        ) : (
          <img
            src={page.src}
            alt={page.alt}
            onLoad={() => setLoaded(true)}
            onError={() => { setLoaded(true); setError(true); }}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              display: loaded ? "block" : "none",
            }}
          />
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "2px 10px 5px",
          borderTop: "1px solid #f3f4f6",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "clamp(7px, 1.1vw, 9px)",
            color: "#d1d5db",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          The Adventures of Ansh
        </span>
        <span
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "clamp(7px, 1.1vw, 9px)",
            color: "#d1d5db",
            fontWeight: 500,
          }}
        >
          {page.id - 1} / {TOTAL_STRIPS}
        </span>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        padding: "20px 28px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #818cf8, #c084fc)" }} />
      <div style={{ maxWidth: 480, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #818cf8, #c084fc)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            flexShrink: 0,
          }}
        >
          📖
        </div>
        <div>
          <div
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: "clamp(13px, 2.2vw, 18px)",
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.02em",
              marginBottom: 6,
            }}
          >
            About This Collection
          </div>
          <div style={{ width: 28, height: 2, background: "linear-gradient(90deg, #818cf8, #c084fc)", borderRadius: 2, margin: "0 auto" }} />
        </div>
        <p
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "clamp(9px, 1.6vw, 13px)",
            color: "#4b5563",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          <span style={{ color: "#6366f1", fontWeight: 600 }}>The Adventures of Ansh</span> was inspired by the
          wonderful comic book series —{" "}
          <em style={{ fontWeight: 600, color: "#111827" }}>Calvin and Hobbes</em> — by Bill Watterson.
        </p>
        <p
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "clamp(9px, 1.6vw, 13px)",
            color: "#4b5563",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          These pictures were clicked when Ansh was between{" "}
          <strong style={{ color: "#111827" }}>6 months to 24 months of age</strong> (except the last one, when he
          was probably a little older) and they were stitched together in a story format to share with friends and
          family.
        </p>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "#f5f3ff",
            border: "1px solid #e0e7ff",
            borderRadius: 20,
            padding: "5px 12px",
            marginTop: 4,
          }}
        >
          <span style={{ fontSize: 12 }}>❤️</span>
          <span style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: "clamp(8px, 1.3vw, 11px)", color: "#6366f1", fontWeight: 500 }}>
            Made with love for family &amp; friends
          </span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #818cf8, #c084fc)" }} />
    </div>
  );
}

function CoverPage() {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(145deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        boxSizing: "border-box",
        padding: "16px 16px 12px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(99,102,241,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.12) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ textAlign: "center", zIndex: 1, flexShrink: 0 }}>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "clamp(7px, 1.3vw, 10px)",
            color: "#a5b4fc",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          A Comic Strip Collection
        </div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "clamp(16px, 4vw, 38px)",
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          The Adventures
          <br />
          <span style={{ background: "linear-gradient(90deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            of Ansh
          </span>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "10px 0",
          minHeight: 0,
          zIndex: 1,
        }}
      >
        {!error && (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            {!loaded && (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 22, height: 22, border: "2.5px solid rgba(255,255,255,0.2)", borderTopColor: "#818cf8", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
              </div>
            )}
            <img
              src="/comics/strip_01.jpg"
              alt="The Adventures of Ansh — Strip 1"
              onLoad={() => setLoaded(true)}
              onError={() => { setLoaded(true); setError(true); }}
              style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: loaded ? "block" : "none", borderRadius: 6, boxShadow: "0 8px 40px rgba(0,0,0,0.5)" }}
            />
          </div>
        )}
        {error && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.4)", fontFamily: "Inter, system-ui, sans-serif", fontSize: 12 }}>
            <div style={{ fontSize: 24 }}>🖼️</div>
            <div>Add strip_01.jpg to display here</div>
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", zIndex: 1, flexShrink: 0 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(129,140,248,0.15)",
            border: "1px solid rgba(129,140,248,0.3)",
            borderRadius: 20,
            padding: "4px 12px",
          }}
        >
          <span style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: "clamp(7px, 1.3vw, 10px)", color: "#a5b4fc", fontWeight: 500, letterSpacing: "0.04em" }}>
            23 comics · Inspired by Calvin &amp; Hobbes
          </span>
        </div>
      </div>
    </div>
  );
}

function BackCoverPage() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(145deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        gap: 10,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 60%)", pointerEvents: "none" }} />
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: "clamp(20px, 4.5vw, 38px)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em", zIndex: 1 }}>
        The End.
      </div>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: "clamp(8px, 1.6vw, 12px)", color: "#6366f1", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", zIndex: 1 }}>
        The Adventures of Ansh
      </div>
    </div>
  );
}

export default function FlipBook() {
  const bookRef = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pageSize, setPageSize] = useState({ width: 700, height: 440 });
  const [showRotateHint, setShowRotateHint] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isPortrait, isMobile } = useOrientation();

  useEffect(() => {
    setShowRotateHint(isMobile && isPortrait);
  }, [isMobile, isPortrait]);

  const updateSize = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    if (isMobile) {
      // On mobile: full bleed, no header space needed
      const SIDE_BTN = 52;
      const INDICATOR_H = 36;
      const availW = rect.width - SIDE_BTN * 2 - 8;
      const availH = rect.height - INDICATOR_H - 12;
      setPageSize({
        width: Math.max(Math.min(availW, 960), 160),
        height: Math.max(Math.min(availH, 640), 100),
      });
    } else {
      const HEADER_H = 76;
      const CONTROLS_H = 64;
      const V_PAD = 16;
      const availW = rect.width - 32;
      const availH = rect.height - HEADER_H - CONTROLS_H - V_PAD * 2 - 20;
      setPageSize({
        width: Math.max(Math.min(availW, 960), 220),
        height: Math.max(Math.min(availH, 640), 140),
      });
    }
  }, [isMobile]);

  useEffect(() => {
    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [updateSize]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        flipNext();
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        flipPrev();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const flipNext = () => { if (bookRef.current && !isFlipping) bookRef.current.pageFlip().flipNext(); };
  const flipPrev = () => { if (bookRef.current && !isFlipping) bookRef.current.pageFlip().flipPrev(); };
  const goToStart = () => { if (bookRef.current) bookRef.current.pageFlip().turnToPage(0); };

  const onFlip = (e: any) => { setCurrentPage(e.data); setIsFlipping(false); };

  const totalPages = TOTAL_STRIPS + 3;
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage >= totalPages - 1;

  const pageLabel =
    currentPage === 0 ? "Cover"
    : currentPage >= totalPages - 1 ? "Back Cover"
    : currentPage === totalPages - 2 ? "About"
    : `${currentPage} / ${TOTAL_STRIPS}`;

  const flipBook = pageSize.width > 100 && pageSize.height > 70 ? (
    <HTMLFlipBook
      ref={bookRef}
      width={pageSize.width}
      height={pageSize.height}
      size="fixed"
      minWidth={160}
      maxWidth={960}
      minHeight={100}
      maxHeight={640}
      drawShadow={true}
      flippingTime={550}
      usePortrait={true}
      startZIndex={0}
      autoSize={false}
      maxShadowOpacity={0.4}
      showCover={true}
      mobileScrollSupport={true}
      clickEventForward={false}
      useMouseEvents={true}
      swipeDistance={30}
      showPageCorners={true}
      disableFlipByClick={false}
      style={{}}
      className="flipbook"
      startPage={0}
      onFlip={onFlip}
      onChangeOrientation={() => {}}
      onChangeState={(e: any) => {
        if (e.data === "flipping") setIsFlipping(true);
        else setIsFlipping(false);
      }}
    >
      <div data-density="hard"><CoverPage /></div>
      {comicPages.map((page) => (
        <div key={page.id}><StripPage page={page} /></div>
      ))}
      <div><AboutPage /></div>
      <div data-density="hard"><BackCoverPage /></div>
    </HTMLFlipBook>
  ) : null;

  // ─── MOBILE LAYOUT ───────────────────────────────────────────────
  if (isMobile) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes rockPhone { 0%, 100% { transform: rotate(-12deg); } 50% { transform: rotate(12deg); } }
        `}</style>

        {showRotateHint && <RotatePrompt />}

        <div
          ref={containerRef}
          style={{
            height: "100vh",
            background: "#09090b",
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            boxSizing: "border-box",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Book area with side nav buttons */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0, position: "relative" }}>

            {/* Prev button — left side, full height tap zone */}
            <button
              onClick={flipPrev}
              disabled={isFirstPage || isFlipping}
              aria-label="Previous page"
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 52,
                background: "transparent",
                border: "none",
                cursor: isFirstPage ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: isFirstPage ? "rgba(255,255,255,0.04)" : "rgba(99,102,241,0.18)",
                  border: `1px solid ${isFirstPage ? "rgba(255,255,255,0.06)" : "rgba(99,102,241,0.35)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.15s",
                }}
              >
                <ChevronLeft size={18} color={isFirstPage ? "#3f3f46" : "#818cf8"} />
              </div>
            </button>

            {/* Book */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)",
              }}
            >
              {flipBook}
            </div>

            {/* Next button — right side, full height tap zone */}
            <button
              onClick={flipNext}
              disabled={isLastPage || isFlipping}
              aria-label="Next page"
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                bottom: 0,
                width: 52,
                background: "transparent",
                border: "none",
                cursor: isLastPage ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: isLastPage ? "rgba(255,255,255,0.04)" : "rgba(99,102,241,0.18)",
                  border: `1px solid ${isLastPage ? "rgba(255,255,255,0.06)" : "rgba(99,102,241,0.35)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.15s",
                }}
              >
                <ChevronRight size={18} color={isLastPage ? "#3f3f46" : "#818cf8"} />
              </div>
            </button>
          </div>

          {/* Bottom indicator bar */}
          <div
            style={{
              height: 36,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 10px",
              gap: 6,
            }}
          >
            {/* Home */}
            <button
              onClick={goToStart}
              aria-label="Back to start"
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: 4,
                display: "flex",
                alignItems: "center",
                color: "#52525b",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <Home size={14} />
            </button>

            {/* Page indicator */}
            <div
              style={{
                flex: 1,
                textAlign: "center",
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 11,
                fontWeight: 600,
                color: "#52525b",
                letterSpacing: "0.04em",
              }}
            >
              {pageLabel}
            </div>

            {/* Zoom controls */}
            <div style={{ display: "flex", gap: 2 }}>
              <button
                onClick={() => setZoom((z) => Math.max(0.7, parseFloat((z - 0.1).toFixed(1))))}
                aria-label="Zoom out"
                style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4, color: "#52525b", display: "flex", alignItems: "center", WebkitTapHighlightColor: "transparent" }}
              >
                <ZoomOut size={13} />
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(1.4, parseFloat((z + 0.1).toFixed(1))))}
                aria-label="Zoom in"
                style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4, color: "#52525b", display: "flex", alignItems: "center", WebkitTapHighlightColor: "transparent" }}
              >
                <ZoomIn size={13} />
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ─── DESKTOP LAYOUT ──────────────────────────────────────────────
  const btnBase: React.CSSProperties = {
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 5,
    transition: "all 0.15s",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 13,
    fontWeight: 500,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes rockPhone { 0%, 100% { transform: rotate(-12deg); } 50% { transform: rotate(12deg); } }
        .flip-btn:hover:not(:disabled) { background: rgba(99,102,241,0.2) !important; border-color: rgba(99,102,241,0.3) !important; }
        .flip-btn:active:not(:disabled) { transform: scale(0.96); }
      `}</style>

      <div
        ref={containerRef}
        style={{
          height: "100vh",
          background: "#09090b",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "16px 16px",
          boxSizing: "border-box",
          userSelect: "none",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            height: 76,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            flexShrink: 0,
            width: "100%",
          }}
        >
          <h1
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: "clamp(20px, 4vw, 34px)",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            The Adventures{" "}
            <span style={{ background: "linear-gradient(90deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              of Ansh
            </span>
          </h1>
          <p style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#52525b", fontSize: "clamp(9px, 1.4vw, 11px)", margin: "4px 0 0", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>
            A Comic Strip Flipbook · 23 Stories
          </p>
        </div>

        {/* Book */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: 0 }}>
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "center center",
              transition: "transform 0.25s ease",
              borderRadius: 10,
              overflow: "hidden",
              boxShadow: "0 25px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)",
            }}
          >
            {flipBook}
          </div>
        </div>

        {/* Controls */}
        <div style={{ height: 64, display: "flex", alignItems: "center", gap: 6, flexShrink: 0, width: "100%", justifyContent: "center" }}>
          <button className="flip-btn" onClick={goToStart} title="Back to start" style={{ ...btnBase, background: "rgba(255,255,255,0.05)", color: "#a1a1aa", padding: "9px 11px" }}>
            <RotateCcw size={14} />
          </button>
          <button
            className="flip-btn"
            onClick={flipPrev}
            disabled={isFirstPage || isFlipping}
            style={{ ...btnBase, background: isFirstPage ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)", color: isFirstPage ? "#3f3f46" : "#a1a1aa", cursor: isFirstPage ? "not-allowed" : "pointer", padding: "9px 16px" }}
          >
            <ChevronLeft size={16} />
            Prev
          </button>
          <div
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 8,
              color: "#a5b4fc",
              padding: "9px 18px",
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: "clamp(11px, 2vw, 13px)",
              fontWeight: 600,
              minWidth: 130,
              textAlign: "center",
            }}
          >
            {pageLabel}
          </div>
          <button
            className="flip-btn"
            onClick={flipNext}
            disabled={isLastPage || isFlipping}
            style={{ ...btnBase, background: isLastPage ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)", color: isLastPage ? "#3f3f46" : "#a1a1aa", cursor: isLastPage ? "not-allowed" : "pointer", padding: "9px 16px" }}
          >
            Next
            <ChevronRight size={16} />
          </button>
          <div style={{ display: "flex", gap: 4 }}>
            <button className="flip-btn" onClick={() => setZoom((z) => Math.max(0.6, parseFloat((z - 0.1).toFixed(1))))} title="Zoom out" style={{ ...btnBase, background: "rgba(255,255,255,0.05)", color: "#a1a1aa", padding: "9px 10px" }}>
              <ZoomOut size={14} />
            </button>
            <button className="flip-btn" onClick={() => setZoom((z) => Math.min(1.4, parseFloat((z + 0.1).toFixed(1))))} title="Zoom in" style={{ ...btnBase, background: "rgba(255,255,255,0.05)", color: "#a1a1aa", padding: "9px 10px" }}>
              <ZoomIn size={14} />
            </button>
          </div>
        </div>

        <div style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: "clamp(8px, 1.3vw, 10px)", color: "#3f3f46", textAlign: "center", marginTop: 4, letterSpacing: "0.05em", flexShrink: 0 }}>
          Arrow keys · Swipe · Click edges to flip
        </div>
      </div>
    </>
  );
}
