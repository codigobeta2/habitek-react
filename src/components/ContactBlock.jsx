
import { useEffect } from "react";

import '../scss/atoms/icon-text.scss';
import '../scss/molecules/form-7.scss';

export default function ContactBlock(){

  useEffect(() => {

    const inputs = document.querySelectorAll('.wpcf7-form-control');
    const labels = document.querySelectorAll('.custom-form-7 label');

    function addClassToLabel(label) {
      label.classList.add('up');
    }

    function removeClassFromLabel(label) {
      label.classList.remove('up');
    }

    function getLabel(input) {
      const container = input.closest('p');
      return container ? container.querySelector('label') : null;
    }

    function handleFocus(input) {
      const label = getLabel(input);
      if (label) addClassToLabel(label);
    }

    function handleBlur(input) {
      const label = getLabel(input);
      if (!label) return;

      const isEmpty =
        (input.type === 'checkbox' && !input.checked) ||
        (input.tagName === 'SELECT' && (!input.value || input.selectedIndex === 0)) ||
        (!input.value && input.type !== 'checkbox');

      if (isEmpty) removeClassFromLabel(label);
    }

    function openNativeSelect(selectEl) {
      if (!selectEl || selectEl.tagName !== 'SELECT' || selectEl.multiple || selectEl.disabled) return;

      selectEl.focus();

      if (typeof selectEl.showPicker === 'function') {
        try { selectEl.showPicker(); return; } catch (e) {}
      }

      try {
        selectEl.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      } catch (e) {}

      try { selectEl.click(); } catch (e) {}
    }

    inputs.forEach(input => {
      input.addEventListener('focus', () => handleFocus(input));
      input.addEventListener('blur', () => handleBlur(input));

      if (input.tagName === 'SELECT') {
        input.addEventListener('change', () => handleFocus(input));
      } else {
        input.addEventListener('input', () => handleFocus(input));
      }
    });

    labels.forEach(label => {
      label.addEventListener('click', function () {
        const input =
          document.getElementById(label.getAttribute('for')) ||
          label.closest('p')?.querySelector('.wpcf7-form-control');

        if (input) {
          input.focus();
          handleFocus(input);
          if (input.tagName === 'SELECT') openNativeSelect(input);
        }
      });
    });

    // Estado inicial
    inputs.forEach(input => {
      const label = getLabel(input);
      if (!label) return;

      const filled =
        (input.type === 'checkbox' && input.checked) ||
        (input.value && input.type !== 'checkbox');

      if (filled) addClassToLabel(label);
    });

    // Reemplazo legal_text
    document.querySelectorAll('.wpcf7-list-item-label').forEach(el => {
      if (el.textContent.trim() === 'legal_text') {
        el.innerHTML = "Acepto el <a href='/aviso-legal' target='_blank'>aviso legal</a> y la <a href='/politica-de-privacidad' target='_blank'>política de privacidad</a>.";
      }
    });

    // Formato móvil
    document.querySelectorAll('.js-mobile-format').forEach(el => {
      let d = (el.textContent || '').replace(/\D+/g, '').slice(-9);
      if (!d) return;
      el.textContent = d.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4');
    });

  }, []);

  return (
    // ⬇️ TU JSX EXACTO SIN TOCAR


        <section className="module_contact mg-custom--xl mg-custom--reverse  bg-light u-pt-s">
        <div className="container">
            <div className="row u-px-contain">
            <div className="col">
                <div className="grid">
                <div className="grid-col u-mt-m">
                    <div className="text-block">
                    <h2 className="text-size--2xl text-family--anton">
                        Otros contatos_
                    </h2>
                    <p className="text-size--xs u-mt-2xs">
                        También puedes contactar con nosotros directamente a través del email o teléfono o por alguna de las redes sociales:
                    </p>
                    <div className="u-mt-s text-size--s">
                        <div className="icon-text"><span className="email"></span><a href="mailto:info@nombredominio.com">info@nombredominio.com</a></div>
                        <div className="icon-text u-mt-3xs"><span className="phone"></span><a href="tel:+34600000000">+34 600 00 00 00</a></div>
                        <div className="icon-text u-mt-3xs"><span className="phone whatsapp"></span><a href="tel:+34600000000">+34 600 00 00 00</a></div>
                        <div className="icon-text u-mt-3xs"><span className="location"></span><a href="https://maps.google.com/?q=Alicante" target="_blank" rel="noreferrer">Alicante (y online)</a></div>
                        <div className="icon-text u-mt-3xs"><span className="schedule"></span>L–V: 09:00–19:00</div>
                        <div className="text-block__rrss">
                        <div className="icon-text"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><span className="phone light-instagram"></span></a></div>
                        <div className="icon-text"><a href="https://www.facebook.com/" target="_blank" rel="noreferrer"><span className="phone light-facebook"></span></a></div>
                        <div className="icon-text"><a href="https://x.com/" target="_blank" rel="noreferrer"><span className="phone light-x"></span></a></div>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="grid-col grid-col--form-style">
                    <div className="text-block">
                    <h2 className="text-size--2xl text-family--anton">
                        Formulario_
                    </h2>
                    <p className="text-size--xs u-mt-2xs">
                        Contacta a través de siguiente formulario.
                    </p>
                    </div>
                    <div className="u-mt-s">
                        <form action="/forms/#wpcf7-f827-p963-o1" method="post" className="wpcf7-form init" aria-label="Formulario de contacto" noValidate data-status="init">
                           
                            <div className="custom-form-7">
                                <div className="grid">
                                <div className="grid-col">
                                    <p>
                                      <label>Nombre*</label>
                                      <span className="wpcf7-form-control-wrap" data-name="your-name">
                                        <input size="40" maxLength="400" className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required" autoComplete="name" aria-required="true" aria-invalid="false" defaultValue="" type="text" name="your-name" />
                                      </span>
                                    </p>
                                </div>
                                <div className="grid-col">
                                    <p><label>Teléfono</label><span className="wpcf7-form-control-wrap" data-name="tel-277"><input size="40" maxLength="400" className="wpcf7-form-control wpcf7-tel wpcf7-text wpcf7-validates-as-tel" aria-invalid="false" defaultValue="" type="tel" name="tel-277" /></span></p>
                                </div>
                                </div>
                                <div className="grid">
                                <div className="grid-col">
                                    <p><label>Email*</label><span className="wpcf7-form-control-wrap" data-name="your-email"><input size="40" maxLength="400" className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email" autoComplete="email" aria-required="true" aria-invalid="false" defaultValue="" type="email" name="your-email" /></span></p>
                                </div>
                                </div>
                                <div className="grid">
                                <div className="grid-col">
                                    <p><label>Mensaje</label><span className="wpcf7-form-control-wrap" data-name="your-message"><textarea cols="40" rows="10" maxLength="2000" className="wpcf7-form-control wpcf7-textarea" aria-invalid="false" name="your-message"></textarea></span></p>
                                </div>
                                </div>
                                <div className="grid checkbox">
                                <div className="grid-col legal">
                                    <p><span className="wpcf7-form-control-wrap" data-name="checkbox-314"><span className="wpcf7-form-control wpcf7-checkbox wpcf7-validates-as-required"><span className="wpcf7-list-item first last"><label><input type="checkbox" name="checkbox-314[]" value="legal_text" /><span className="wpcf7-list-item-label">Acepto el <a href="/aviso-legal" target="_blank" rel="noreferrer">aviso legal</a> y la <a href="/politica-de-privacidad" target="_blank" rel="noreferrer">política de privacidad</a>.</span></label></span></span></span></p>
                                </div>
                                </div>
                                <div className="grid checkbox">
                                
                                </div>
                                <div className="grid">
                                <div className="grid-col">
                                    <p>Los campos con (*) son obligatorios.</p>
                                </div>
                                </div>
                                <div className="grid u-mt-s">
                                <div className="grid-col u-center-element submit-block">
                                    <p><input className="wpcf7-form-control wpcf7-submit has-spinner" type="submit" value="Enviar" /><span className="wpcf7-spinner"></span></p>
                                </div>
                                </div>
                            </div>
                            <div className="wpcf7-response-output" aria-hidden="true"></div>
                            </form>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        <div className="mask-color" style={{ backgroundColor: "#ffffff" }}></div>
        <img data-original="/assets/images/reforma-bg.jpg" alt="Fondo del módulo de contacto" className="lazy mask-img" width="960" height="700" />
    </section>
    )
}