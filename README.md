# Almudena Study

App para preparar los exámenes del Máster de Profesorado (Unizar):

- 14 dic: Sociedad, familia y procesos grupales (63202). Partes de Joel y Ariana, por separado o juntas.
- 16 dic: Procesos y contextos educativos (63201)
- 18 dic: Psicología del desarrollo y de la educación (63200)

## Publicarla gratis en GitHub Pages (5 minutos)

1. Entra en github.com y crea un repositorio nuevo y público, por ejemplo `almudena-study`.
2. Pulsa **Add file → Upload files** y arrastra todos los archivos de esta carpeta
   (`index.html`, `styles.css`, `app.js`, `sync.js`, `data.js`, `content.js`, `explain.js`, `extra_tests.js`, `pce_bank.js`, `esquemas.js`, `jr.js`, `ama.js`, `episodios.js`, `episodios2.js`, `dci.js`, `opo.js`, `opo_real.js`, `opo_plan.js`, `opo_lecc.js`, `.nojekyll` y la carpeta `videos/` entera, `README.md`).
   Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y pulsa **Save**.
4. En uno o dos minutos la app estará en `https://TU-USUARIO.github.io/almudena-study/`.

No hay que crear ninguna base de datos ni cuenta en ningún sitio más.

## Cómo funciona la sincronización

- La app usa un servidor MQTT público y gratuito (HiveMQ; si falla, prueba EMQX y Mosquitto) por WebSocket.
  Los datos se guardan allí como mensajes "retenidos", así que no hace falta montar nada.
- Todos los que usen el mismo **código de sala** (por defecto `almudena-7kq39`) se ven en la pestaña **Grupo**:
  quién está conectado ahora, desde qué dispositivo e IP, el historial de conexiones y una clasificación.
- Cada vez que se abre la app pregunta **¿Eres X?**. Contestar no borra nada: si es otra persona, el progreso anterior se guarda aparte en ese navegador.
- Si escribes un nombre que ya existe en la sala desde otro dispositivo, pregunta si eres tú. Si dices que sí, se junta el progreso; si no, te pide añadir apellido o inicial para no mezclar a dos personas.
- La app no sube nada hasta haber recibido lo que ya hay en la sala, así un dispositivo nuevo no puede pisar el progreso guardado. Al volver a la pestaña, vuelve a pedir el progreso (también hay un botón en Datos).
- Puedes compartir un enlace que abra directamente una sala: `https://…/almudena-study/?sala=mi-sala`.
- Los servidores públicos no garantizan guardar los datos para siempre: usa **Datos → Exportar JSON** de vez en cuando como copia.
  Si algún día la sincronización falla, la app sigue funcionando con lo guardado en el navegador.
- Lo que pasa por el servidor es público para quien sepa el código de sala. No guardes nada sensible.

## Sobre el nombre del dispositivo y la IP

- La IP se obtiene de ipapi.co (o ipify si falla) al abrir la app.
- Los navegadores no dejan leer el nombre real del ordenador. La app detecta sistema, modelo (cuando el navegador lo da, por ejemplo en Android con Chrome) y navegador, y cada persona puede cambiar ese nombre en **Datos**.

## Métodos de estudio que usa

- Repaso espaciado de tarjetas (cada una vuelve cuando estás a punto de olvidarla; los intervalos se ajustan a los días que faltan para el examen).
- Recuperación activa: preguntas tipo test con corrección inmediata y una caja de "Mis fallos".
- Práctica intercalada: el botón **Estudiar ahora** mezcla asignaturas, dando más peso al examen más cercano.
- Para desarrollo y casos prácticos: escribir de memoria, comparar con la respuesta modelo y marcar lo cubierto.
- Simulacros con la misma fórmula de nota que el examen real y pomodoro opcional.

## Contenido

Sacado de los documentos de estudio: *Gran Premio PCE*, *Guía visual completa de Psicología del Desarrollo (T0–T7)*,
*Simulacros SFPG Parte 1 y 2* y *Manual de Sociología de Ariana*.
Los tests extra («a fondo», por tema y de repaso de Joel y Ariana) y las explicaciones de las tarjetas se han redactado a partir de estos mismos documentos. Los tests de PCE se han redactado a partir del manual porque no traía preguntas tipo test; su formato exacto (opciones y penalización) no viene en los apuntes.

## Si ya la tenías subida

Para actualizarla, sube otra vez todos los archivos al repositorio (Add file → Upload files) y acepta reemplazarlos.
Tu progreso no se pierde: está en el navegador y en la sala.


## Vídeos de Psicología
En Psico → «Vídeos con las chicas» hay 7 capítulos con personajes (Paula, Almudena, Raquel, María y Belén). La voz la pone el propio navegador (síntesis de voz del sistema), así que suena distinta en cada dispositivo; si no hay voz en español, salen los subtítulos y avanza solo. Los guiones están en `episodios.js`. Debajo están los casos prácticos de Juan Ramón en vídeo (24, ordenados por probabilidad), y en Amalia → «Vídeos de casos» sus 11 casos; esos se generan solos a partir de `jr.js` y `ama.js`.

La carpeta `videos/` tiene un vídeo resumen por tema (MP4 de 2-3 min) y su imagen de portada. En la web se ven en Psico → Vídeos resumen con la contraseña 2002. Son archivos públicos del repositorio: la contraseña solo evita que se vean desde la app sin ella.


## Diseño curricular e instruccional
Asignatura nueva (examen el 22 de diciembre a las 16:00), hecha solo con los apuntes de los temas 1 a 4: `dci.js` (tarjetas, tests, preguntas de desarrollo, esquemas y chuleta). Los capítulos con las chicas de Diseño y de Amalia están en `episodios2.js`.

## Oposiciones (pestaña Opos)
Sección aparte con su propia contraseña (no es la de la web). Tiene las dos oposiciones por separado: Universidad de Zaragoza OPO-06/2026 (Técnicos Superiores de Informática, A1) y Ayuntamiento de Zaragoza (Técnica/o Medio Informática/o, A2, expediente 1726). Datos en `opo.js`: cómo es cada examen y cuánto resta, calendario oficial, temario completo (88 y 60 temas), enlaces oficiales, plan por bloques comunes, tarjetas, tests, simulacros con la penalización real y calculadora de nota.

- El progreso de esta sección se queda en el dispositivo: no se envía al grupo.
- Al entrar en Opos, la app intenta leer las dos webs oficiales (como mucho cada 6 horas) a través de un proxy público y avisa si aparece una fecha nueva en los anuncios. Si la web no se deja leer, lo dice y hay un botón para abrirla.
- Para actualizar el calendario a mano, edita `timeline` y `next` en `opo.js`.
- `opo_real.js`: examen real del Ayuntamiento (17/12/2026) con la plantilla provisional, y preguntas nuevas al mismo estilo para Unizar. La oposición del Ayuntamiento está en espera: la app vigila la web de empleo por si salen plazas nuevas de Técnica/o Medio Informática/o.
- `opo_plan.js`: esquemas de la oposición y plan de cada día hasta el examen de Unizar (23/01/2027).
- `opo_lecc.js`: clases para tontos (una por bloque, en texto y como vídeo con voz) y tarjetas explicadas con ejemplos.
