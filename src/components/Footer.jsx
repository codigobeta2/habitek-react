import '../scss/molecules/footer.scss';
import '../scss/molecules/bottom-bar.scss';

export default function Footer() {
  return (

      <footer id="colophon" className="site-footer u-p-0">
        <div className="container">
          <div className="row u-px-contain">
            <div className="col">
              <div className="footer">

                <div className="footer__left">
                  <div className="footer__left-logo">
                    <img src="/images/logo-white.png" alt="Logotipo" width="218" height="25" loading="lazy" />
                  </div>

                  <div className="footer__left-social">
                    <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <img src="https://www.codigobeta.es/wp-content/uploads/2024/11/icon-instagram-white.svg" alt="Instagram" width="32" height="32" loading="lazy" />
                    </a>
                    <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <img src="https://www.codigobeta.es/wp-content/uploads/2024/11/icon-facebook-white.svg" alt="Facebook" width="32" height="32" loading="lazy" />
                    </a>
                    
                    <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">
                      <img src="https://www.codigobeta.es/wp-content/uploads/2024/11/icon-x-white.svg" alt="Twitter" width="32" height="32" loading="lazy" />
                    </a>
                  </div>
                </div>

                <div className="footer__right">
                  <div className="footer__right-block1">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. pariatur.
                  </div>

                  <div className="footer__right-block2">
                    <ul>
                      <li className="title"><strong>SITEMAP</strong></li>
                      <li><a href="/">Opción menú</a></li>
                      <li><a href="/">Opción menú</a></li>
                      <li><a href="/">Opción menú</a></li>
                      <li><a href="/">Opción menú</a></li>
                    </ul>

                    <ul>
                      <li className="title hidden"><strong>Título</strong></li>
                      <li><a href="/">Opción menú</a></li>
                      <li><a href="/">Opción menú</a></li>
                      <li><a href="/">Opción menú</a></li>
                      <li><a href="/">Opción menú</a></li>
                    </ul>

                    <ul className="color-mode--white">
                      <li className="title"><strong>CONTACTO</strong></li>
                      <li>
                        <div className="icon-text">
                          <span className="phone"></span>
                          <a href="tel:+346000000">+34 <strong className="js-mobile-format">600 00 00</strong></a>
                        </div>
                      </li>
                      <li>
                        <div className="icon-text">
                          <span className="whatsapp"></span>
                          <a href="tel:+346000000">+34 600 00 00</a>
                        </div>
                      </li>
                      <li>
                        <div className="icon-text">
                          <span className="email"></span>
                          <a href="mailto:info@nombredominio.com">info@nombredominio.com</a>
                        </div>
                      </li>
                      <li>
                        <div className="icon-text">
                          <span className="location"></span>
                          <a href="/">C/ Nombre Calle 100</a>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        <div className="color-bg--black color-element--white">
          <div className="container">
            <div className="row u-px-contain">
              <div className="col">
                <div className="bottom-bar">
                  <div className="bottom-bar__left">
                    Desarrollado por <a href="https://www.codigobeta.es/" target="_blank" rel="noreferrer" className="text-style--underline">CODIGOBETA</a>
                  </div>
                  <div className="bottom-bar__right">
                    <nav aria-label="Secondary menu" className="footer-secondary footer-navigation">
                      <ul className="footer-navigation-wrapper">
                        <li><a href="/aviso-legal"><span>Aviso legal</span></a></li>
                        <li><a href="/politica-de-privacidad"><span>Política de privacidad</span></a></li>
                        <li><a href="/cookies"><span>Cookies</span></a></li>
                        <li className="copyright">Copyright © 2025 Todos los derechos reservados</li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      

  )
}