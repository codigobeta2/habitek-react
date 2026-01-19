import { useEffect } from "react";

export default function BodyPageClass() {
  useEffect(() => {
    // Calcula el "nombre" de página a partir de la URL
    let path = window.location.pathname || "/";
    path = path === "/" ? "home" : path.replace(/^\/+|\/+$/g, "");

    // Normaliza: minúsculas, quita caracteres raros, y convierte / o _ en -
    const slug = path
      .toLowerCase()
      .replace(/[^a-z0-9-/_]/g, "")
      .replace(/[\/_]+/g, "-");

    const cls = `page-${slug}`;

    // Limpia cualquier clase anterior tipo page-*
    const prev = Array.from(document.body.classList).filter(c => c.startsWith("page-"));
    prev.forEach(c => document.body.classList.remove(c));

    // Añade la nueva
    document.body.classList.add(cls);

    // Cleanup
    return () => {
      document.body.classList.remove(cls);
    };
  }, []);

  return null;
}
