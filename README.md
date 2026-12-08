# MezquitalConecta (v8 — Limpio + Cerrar sesión)

Prototipo web PWA para el catálogo agrícola, artesanal y Trueque 2.0 en el Valle del Mezquital, Hidalgo (SIGPE `27-AS4698`).

## Cambios incluidos en esta versión
- Botón funcional **Cerrar sesión** dentro del modal de perfil (`#btn-cerrar-sesion`) que limpia la sesión activa, reinicia los campos del perfil y actualiza la interfaz.
- Eliminación de datos y usuarios de prueba precargados (`INITIAL_STATE` con sesión, publicaciones y negociaciones vacías).
- Actualización del Service Worker (`mezquitalconecta-v8-clean`) con estrategia network-first para evitar que se quede pegada la versión anterior en caché.
