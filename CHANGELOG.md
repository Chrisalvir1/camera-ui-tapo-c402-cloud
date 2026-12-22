# Cambios

## [1.1.0] - 2026-12-21

- Versión estable basada en `v1.1.0-beta.3`, validada en hardware real en Camera.UI.
- Recupera el Frame Worker de las C402 tras actualizar o reiniciar el plugin en caliente. El watchdog reconecta al detectar vídeo y espera tres fallos consecutivos antes de desconectar.
- Actualiza PyTapo a 3.4.46, python-kasa a 0.13.0, Camera.UI SDK a 1.5.7, CLI a 0.2.10, TypeScript a 7.1.2, `@types/node` a 26.6.12 y Node LTS de CI a 26.15.1.
- Conserva perfiles, IDs, credenciales, fuente de vídeo, emparejamientos HomeKit y el nivel de protocolo 2.

## [1.1.0-beta.3] - 2026-12-21

- Recupera el Frame Worker de las C402 tras actualizar o reiniciar el plugin en caliente. El watchdog reconecta al detectar vídeo y espera tres fallos consecutivos antes de desconectar.

## [1.1.0-beta.2] - 2026-12-21

- Actualiza Camera.UI SDK a 1.5.7 y CLI a 0.2.10.
- Actualiza PyTapo a 3.4.46 en el worker activo y su instalación privada; mantiene python-kasa 0.13.0.
- No cambia perfiles, emparejamientos ni la fuente de vídeo.

## [1.1.0-beta.1] - 2026-12-18

- Actualiza PyTapo a 3.4.45 y conserva python-kasa 0.13.0, ambos estables. El worker se instala en un directorio privado versionado y no modifica el anterior.
- Actualiza SDK Camera.UI a 1.5.6, CLI a 0.2.9, TypeScript a 7.1.2, tipos Node a 26.6.12 y Node LTS de CI a 26.15.1.
- Verifica en CI la versión y el worker exactos dentro del ZIP de Camera.UI. Mantiene el nivel de protocolo 2 del paquete anterior.
- No cambia perfiles, IDs, credenciales, fuente de video ni emparejamientos. La beta usa un canal separado de la estable.

## [1.0.8] - 2026-11-19

- Corrige la distribución de v1.0.7: el árbol activo `rebuild/src` ahora instala y exige realmente PyTapo 3.4.32.
- Usa un directorio privado nuevo `pytapo-3.4.32-kasa-0.12.0`, por lo que no sobrescribe la instalación privada anterior.
- Conserva sin migración perfiles, IDs de cámara, credenciales, puertos, preferencias, sensores y configuración HomeKit.
- Añade una prueba de contrato que impide volver a publicar una versión donde el manifiesto y el bundle activo declaren versiones distintas de PyTapo.


## [1.0.7] - 2026-11-19

- Actualiza pytapo de 3.4.31 a 3.4.32. El cambio upstream endurece la conversión y el manejo de archivos multimedia; las APIs de telemetría y control usadas por este plugin no cambian.
- Conserva sin migración los perfiles, IDs de cámara, credenciales, puertos y preferencias almacenadas de v1.0.6.
- Añade validación de actualización para impedir regresiones de configuración y mantiene CI de pull requests.

## [1.0.6] - 2026-11-17

- Actualiza CLI Camera.UI a 0.1.9, SDK a 1.4.11 y TypeScript a 7.0.2 en los dos manifiestos.
- Actualiza pytapo a 3.4.31 y regenera el worker embebido; mantiene python-kasa 0.12.0.
- Alinea los manifiestos y la publicación con Node 26.13.1 LTS y npm 12.2.3.

## 0.2.0-alpha.7

- Quita los selectores de vídeo experimentales que dejaron sin imagen a la C402 real.
- Fija la fuente en el único selector probado (`subtype=0`, HD); conserva las pistas originales H.264 y PCMA sin recodificarlas.
- Documenta por separado la ficha oficial 1080p y los 2304 × 1296 que anuncia el bitstream medido. Esta versión no disfraza esa diferencia ni recorta la imagen.

## 0.2.0-alpha.6

- Añade un selector nativo experimental para probar variantes de resolución aceptadas por el firmware, sin escalado ni transcodificación.
- Mantiene HD como valor seguro; VGA y variantes 1080p/FHD se envían literalmente al protocolo Tapo y se deben validar en la cámara.
- Al cambiar selector, reconecta las fuentes adoptadas con la selección nueva.

## 0.2.0-alpha.5

- Identifica en Camera UI el modelo como Tapo C402 1080p (1920 × 1080), según la ficha oficial.
- Mantiene H.264 y audio directos, sin transcodificación en el plugin.
- Conserva separadas la especificación comercial y las dimensiones observadas en el stream; no falsifica ni reescribe cuadros.

## 0.2.0-alpha.4

- Quita el selector de autenticación que Camera UI marcaba inválido y simplifica el alta al modo de contraseña Tapo.
- Aclara que se usa la contraseña del TP-Link ID con la que se inicia sesión con correo; no la Camera Account ni credenciales RTSP/ONVIF.

## 0.2.0-alpha.3

- Actualiza el estado de aceptación: plugin instalado en Camera UI; autenticación y pruebas de medios aún pendientes.
- Corrige la documentación visible del paquete para reflejar Python 3.11+, las dependencias fijadas y la instalación local.

## 0.2.0-alpha.2

- Dependencia Kasa compatible fijada y validación del entorno de telemetría Python 3.11+.

## 0.2.0-alpha.1

- Batería, carga, batería baja y sobrecalentamiento con API local; esquema contrastado con C402 real.
- Sesión Python/pytapo persistente por cámara, IPC privado, caducidad y parada de reintentos.
- Controles de privacidad, LED, habilitación de detección y luz blanca con confirmación posterior.
- Sin publicación de falsas detecciones ni sirena no soportada.
- Matriz de compatibilidad con exportador HomeKit existente y parche Switch separado, no aplicado.
- Pendiente de instalación y aceptación real en Camera UI/HomeKit; escrituras no accionadas en hardware.

## 0.1.0-alpha.1

- Base Tapo C402 Cloud para Camera UI y alta manual de varias cámaras por LAN.
- Fuente Tapo dinámica, credenciales conservadas exactamente y política continua.
- Comprobación de servicio, sondeo mediante el host y limpieza del ciclo de vida.
- Pruebas automatizadas y paquete experimental; sensores/HomeKit real pendientes.
