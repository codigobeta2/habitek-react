import '../scss/molecules/masonry-gallery.scss'
import { useEffect, useRef } from "react";

export default function MasonryGallery({ images = [] }) {
  const containerRef = useRef(null);
  const modalRef = useRef(null);
  const modalImgRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const modal = modalRef.current;
    const modalImg = modalImgRef.current;
    if (!container) return;

    const loadMoreBtn = document.getElementById("load-more-btn");
    const loadingImageURL = "https://www.codigobeta.es/wp-content/uploads/2025/02/492329d446c422b0483677d0318ab4fa.gif";
    const BATCH = 8;

    let items = Array.from(container.querySelectorAll(".masonry-item"));
    let visibleCount = 0;
    let currentIndex = -1;

    // --- Debounce a 2 RAF (para asegurar que el DOM ya aplicó tamaños/clases) ---
    let raf = 0;
    const scheduleLayout = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => masonryLayout());
      });
    };

    function masonryLayout() {
      // Re-captura por si React re-renderiza
      items = Array.from(container.querySelectorAll(".masonry-item"));
      const visibleItems = items.filter(i => i.classList.contains("visible"));
      if (!visibleItems.length) return;

      const containerWidth = container.clientWidth || container.offsetWidth;
      const first = visibleItems[0];
      const itemWidth = first.getBoundingClientRect().width || first.offsetWidth;
      if (!itemWidth) return;

      const columns = Math.max(1, Math.floor(containerWidth / itemWidth));
      const columnHeights = new Array(columns).fill(0);

      visibleItems.forEach(item => {
        const minHeight = Math.min(...columnHeights);
        const colIndex = columnHeights.indexOf(minHeight);

        item.style.left = `${colIndex * itemWidth}px`;
        item.style.top = `${minHeight}px`;

        // OJO: offsetHeight cambia cuando carga la img => por eso escuchamos load/mutations
        columnHeights[colIndex] += item.offsetHeight;
      });

      container.style.height = `${Math.max(...columnHeights)}px`;
    }

    function hookImg(img) {
      if (!img || img.dataset.masonryHooked === "1") return;
      img.dataset.masonryHooked = "1";

      // Cada vez que cambie el src (placeholder -> real) o termine de cargar => relayout
      img.addEventListener("load", scheduleLayout);
      img.addEventListener("error", scheduleLayout);
    }

    function loadMoreImages() {
      items = Array.from(container.querySelectorAll(".masonry-item"));

      items.slice(visibleCount, visibleCount + BATCH).forEach(item => {
        item.classList.add("visible");

        const img = item.querySelector("img");
        if (img) {
          hookImg(img);

          // placeholder inicial si no hay src aún
          if (!img.getAttribute("src")) img.setAttribute("src", loadingImageURL);
        }
      });

      visibleCount += BATCH;

      scheduleLayout();

      if (loadMoreBtn) {
        loadMoreBtn.style.display = visibleCount >= items.length ? "none" : "";
      }
    }

    // --- Modal ---
    function getImgsInOrder() {
      return Array.from(container.querySelectorAll("img"));
    }

    function openModalByIndex(index) {
      if (!modal || !modalImg) return;
      const imgs = getImgsInOrder();
      const img = imgs[index];
      if (!img) return;

      modalImg.src = img.dataset.src || img.getAttribute("src") || "";
      modalImg.alt = img.alt || "";
      currentIndex = index;

      modal.classList.add("open");
      document.documentElement.classList.add("open-gallery");
    }

    function closeModal() {
      if (!modal || !modalImg) return;
      modal.classList.remove("open");
      document.documentElement.classList.remove("open-gallery");
      modalImg.src = "";
      currentIndex = -1;
    }

    const onContainerClick = (e) => {
      const img = e.target.closest("#masonry-container img");
      if (!img) return;

      const imgs = getImgsInOrder();
      const index = imgs.indexOf(img);
      if (index === -1) return;

      openModalByIndex(index);
    };

    const onModalClick = (e) => {
      if (!modal) return;

      if (e.target.closest(".modal-gallery-close")) return closeModal();

      if (e.target.closest(".modal-gallery-prev")) {
        e.stopPropagation();
        const imgs = getImgsInOrder();
        if (!imgs.length) return;
        currentIndex = currentIndex <= 0 ? imgs.length - 1 : currentIndex - 1;
        return openModalByIndex(currentIndex);
      }

      if (e.target.closest(".modal-gallery-next")) {
        e.stopPropagation();
        const imgs = getImgsInOrder();
        if (!imgs.length) return;
        currentIndex = currentIndex >= imgs.length - 1 ? 0 : currentIndex + 1;
        return openModalByIndex(currentIndex);
      }
    };

    // --- Observa cambios del lazy (cuando cambia src o class loaded) ---
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes") {
          scheduleLayout();
          break;
        }
      }
    });
    mo.observe(container, {
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "class", "style"]
    });

    // Init
    loadMoreImages();

    window.addEventListener("resize", scheduleLayout);
    loadMoreBtn?.addEventListener("click", loadMoreImages);
    container.addEventListener("click", onContainerClick);
    modal?.addEventListener("click", onModalClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", scheduleLayout);
      loadMoreBtn?.removeEventListener("click", loadMoreImages);
      container.removeEventListener("click", onContainerClick);
      modal?.removeEventListener("click", onModalClick);
      mo.disconnect();

      // Limpia hooks de imágenes
      const imgs = Array.from(container.querySelectorAll("img"));
      imgs.forEach(img => {
        img.removeEventListener("load", scheduleLayout);
        img.removeEventListener("error", scheduleLayout);
        delete img.dataset.masonryHooked;
      });
    };
  }, [images.length]);

  return (
    <section className="module_masonry_fullscreen color-mode--black u-pb-2xl">
      <div className="container-fluid">
        <div className="row u-px-contain">
          <div className="col">

            <div id="masonry-container" ref={containerRef}>
              {images.map((img, index) => (
                <div className="masonry-item" key={index}>
                  <img data-src={img.src} src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt={img.alt} className="lazy" />
                </div>
              ))}
            </div>

            <button id="load-more-btn" className="btn btn-fill--gray">Cargar más</button>

            <div id="imageModal" className="modal-gallery" ref={modalRef}>
              <span className="modal-gallery-close">✕</span>
              <span className="modal-gallery-prev">‹</span>
              <span className="modal-gallery-next">›</span>
              <div className="modal-gallery-content">
                <img id="modalImage" ref={modalImgRef} alt="Galería" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
