import * as React from "react"
import { Link } from "gatsby"
import { withMocalOriginUtm } from "../../utils/links"

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <img src="/mocal-logo-color.svg" alt="Mocal" className="h-7 w-auto" />
            </Link>
            <p className="mt-3 max-w-sm text-sm text-gray-500">
              Conectando a profesionales con los mejores espacios en todo México.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand">Soporte</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href={withMocalOriginUtm("https://mocal.com.mx/about/help-center")}
                  className="text-sm text-gray-500 hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a
                  href={withMocalOriginUtm("https://mocal.com.mx/privacy")}
                  className="text-sm text-gray-500 hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a
                  href={withMocalOriginUtm("https://mocal.com.mx/terms")}
                  className="text-sm text-gray-500 hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Términos
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand">Síguenos</h3>
            <div className="mt-3 flex gap-4">
              <a
                href="https://www.linkedin.com/company/mocalmx"
                className="text-gray-400 transition-colors hover:text-brand"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.32 8.01H4.7V23H.32V8.01zM8.34 8.01h4.19v2.04h.06c.58-1.1 2-2.26 4.11-2.26 4.39 0 5.2 2.89 5.2 6.65V23h-4.38v-7.39c0-1.76-.03-4.03-2.46-4.03-2.46 0-2.84 1.92-2.84 3.9V23H8.34V8.01z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61596677782039"
                className="text-gray-400 transition-colors hover:text-brand"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/mocal_mx/"
                className="text-gray-400 transition-colors hover:text-brand"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0 1.838c-3.15 0-3.522.012-4.765.069-.99.045-1.528.21-1.886.349-.474.184-.812.404-1.167.759-.355.355-.575.693-.759 1.167-.139.358-.304.896-.349 1.886-.057 1.243-.069 1.615-.069 4.765s.012 3.522.069 4.765c.045.99.21 1.528.349 1.886.184.474.404.812.759 1.167.355.355.693.575 1.167.759.358.139.896.304 1.886.349 1.243.057 1.615.069 4.765.069s3.522-.012 4.765-.069c.99-.045 1.528-.21 1.886-.349.474-.184.812-.404 1.167-.759.355-.355.575-.693.759-1.167.139-.358.304-.896.349-1.886.057-1.243.069-1.615.069-4.765s-.012-3.522-.069-4.765c-.045-.99-.21-1.528-.349-1.886a3.13 3.13 0 0 0-.759-1.167 3.13 3.13 0 0 0-1.167-.759c-.358-.139-.896-.304-1.886-.349-1.243-.057-1.615-.069-4.765-.069zm0 3.064a4.935 4.935 0 1 1 0 9.87 4.935 4.935 0 0 1 0-9.87zm0 8.138a3.203 3.203 0 1 0 0-6.406 3.203 3.203 0 0 0 0 6.406zm6.284-8.344a1.153 1.153 0 1 1-2.306 0 1.153 1.153 0 0 1 2.306 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Mocal. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a
              href={withMocalOriginUtm("https://mocal.com.mx/privacy")}
              className="text-sm text-gray-500 hover:text-brand"
              target="_blank"
              rel="noopener noreferrer"
            >
              Política de Privacidad
            </a>
            <a
              href={withMocalOriginUtm("https://mocal.com.mx/legal/cookies")}
              className="text-sm text-gray-500 hover:text-brand"
              target="_blank"
              rel="noopener noreferrer"
            >
              Política de Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
