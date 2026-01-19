import { useEffect } from "react";

export default function LazyLoad() {
  useEffect(() => {
    const imgs = document.querySelectorAll("img.lazy");

    if (!("IntersectionObserver" in window)) {
      imgs.forEach(img => {
        img.src = img.dataset.src;
      });
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        observer.unobserve(img);
      });
    }, { threshold: 0.01, rootMargin: "100px" });

    imgs.forEach(img => observer.observe(img));

    return () => observer.disconnect();
  }, []);

  return null;
}
