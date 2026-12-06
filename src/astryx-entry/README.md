# Grayson Astryx code entry

React 19 and Astryx enhance the existing code-entry welcome page. The classroom remains in its existing JavaScript stack.

## Build

Run `npm ci`, `npm run astryx -- theme build src/themes/grayson/graysonTheme.mjs`, `npm run build`, then `npm run astryx -- doctor --built .`. Copy the two dist assets and the loader into both docs/chinese and public/chinese. Each entry HTML includes the loader.

Styles are isolated in an open shadow root. Vite maps the bundle root token selector to host. Assets load only when the public welcome form exists; native code entry remains as a fallback. No external fonts are requested. The inherited Matcha metadata causes two optional-font warnings; actual UI uses system fonts.

The form uses the existing demo-code handler and local prototype storage. It does not add a server, authentication or cross-device synchronization.

Astryx FormLayoutShowcase adaptation and Core/Matcha: Meta, MIT. React: Meta and contributors, MIT. Third-party licenses are included below.
