import { useEffect } from "react";

export default function SEO({ title, description }) {
  useEffect(() => {
    // TITLE
    if (title) {
      document.title = title;
    }

    // META DESCRIPTION
    if (description) {
      let meta = document.querySelector('meta[name="description"]');

      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", description);
    }
  }, [title, description]);

  return null; // ⬅️ componente lógico, no renderiza nada
}
