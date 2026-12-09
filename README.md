# Almudena Study

App para preparar los exámenes del Máster de Profesorado (Unizar):

- 14 dic: Sociedad, familia y procesos grupales (63202). Partes de Joel y Ariana, por separado o juntas.
- 16 dic: Procesos y contextos educativos (63201)
- 18 dic: Psicología del desarrollo y de la educación (63200)


## Cómo funciona la sincronización

- La app usa un servidor MQTT público y gratuito (HiveMQ; si falla, prueba EMQX y Mosquitto) por WebSocket.
  Los datos se guardan allí como mensajes "retenidos", así que no hace falta montar nada.
- Todos los que usen el mismo **código de sala** (por defecto `almudena-7kq39`) se ven en la pestaña **Grupo**:
  quién está conectado ahora, desde qué dispositivo e IP, el historial de conexiones y una clasificación.
- Con el **mismo nombre** en varios dispositivos (móvil, portátil…), el progreso se comparte y se mezcla.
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
Los tests de PCE se han redactado a partir del manual porque no traía preguntas tipo test; su formato exacto (opciones y penalización) no viene en los apuntes.
