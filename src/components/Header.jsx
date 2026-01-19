import { useEffect } from "react";

import '../scss/molecules/header.scss';



export default function Header() {

  useEffect(() => {

    // ---------- MENÚ MOBILE ----------
    const openMenu = () => {
      document.querySelector(".header__desktop")?.classList.add("open");
      document.documentElement.classList.add("mobile-menu-open");
    };

    const closeMenu = () => {
      document.querySelector(".header__desktop")?.classList.remove("open");
      document.documentElement.classList.remove("mobile-menu-open");
    };

    const openBtn = document.querySelector(".js-open-menu");
    const closeBtn = document.querySelector(".js-close-menu");

    openBtn?.addEventListener("click", openMenu);
    closeBtn?.addEventListener("click", closeMenu);

    // ---------- STICKY HEADER ----------
    const checkScroll = () => {
      const header = document.querySelector(".header");
      if (!header) return;

      if (window.scrollY > 60) {
        header.classList.add("sticky");
      } else {
        header.classList.remove("sticky");
      }
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll);

    // ---------- CLEANUP (OBLIGATORIO) ----------
    return () => {
      openBtn?.removeEventListener("click", openMenu);
      closeBtn?.removeEventListener("click", closeMenu);
      window.removeEventListener("scroll", checkScroll);
    };

}, []);

  return (
    // <header className="header">
    //   <nav>
    //     <a href="/">Home</a>
    //     <a href="/services">Servicios</a>
    //     <a href="/contact">Contacto</a>
    //   </nav>
    // </header>

    <header id="masthead" className="header">
      
      {/* DESKTOP */}
      <div className="header__desktop">
        <div className="header__desktop-container">
          <div className="header__desktop-container-fixed">
            
            <div className="header__desktop-container-fixed-left">
              <span className="logo">
                <a href="/" aria-label="Ir a la home"></a>
              </span>

              <span className="close js-close-menu">
                <img
                  src="https://www.codigobeta.es/wp-content/uploads/2024/08/icon-close.svg"
                  width="20"
                  height="20"
                  alt="Cerrar"
                />
              </span>
            </div>

            <div className="header__desktop-container-fixed-right">
              <nav>
                <a href="/">Home</a>
                <a href="/services">Servicios</a>
                <a href="/contact" className="button">Contacto</a>
                <span class="lang">
                  <a href="/">ES</a>
                  <span>|</span>
                  <a href="/">EN</a>
                </span>
                
              </nav>
            </div>

          </div>
        </div>
      </div>

      {/* MOBILE */}
      <div className="header__mobile">
        <div className="header__mobile-container">
          
          <div className="header__mobile-container-left">
            <span className="icon-menu js-open-menu">
              {/* icon menu */}
            </span>
          </div>

          <div className="header__mobile-container-center">
            <span className="mobile-logo">
              <a href="/" aria-label="Ir a la home"></a>
            </span>
          </div>

          <div className="header__mobile-container-right">
            {/* vacío */}
          </div>

        </div>
      </div>

      <div className="backdrop"></div>
    </header>
  )
}