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

# 1.0.5

- Añade el interruptor MQTT `Alarma manual sin detección`: activa y detiene el aviso manual sin modificar el armado por movimiento. Admite el nombre de comando nuevo de firmware Tapo y apaga su estado tras el temporizador de la cámara.
- Permite exportar los controles de alarma de una C120 asignada, cuando su firmware publica la configuración compatible.

# 1.0.4

- Permite asociar Luz blanca a la C120 existente y exporta armado y modos de alarma por detección de la C402.

# 1.0.3

- Publica la luz blanca de una C120 ya asignada conservando su fuente de video original.

# 1.0.2

- Recupera el control Tapo con un Python 3.11 privado y verificable cuando el intérprete de macOS es incompatible.

# 1.0.1

- Instala y valida las dependencias Python del control Tapo en almacenamiento privado antes de iniciar el proceso de sensores.

# 1.0.0

- Autodescubrimiento automático por escaneo rápido de subred local en puerto 8800 (<500ms).
- Portabilidad completa para cualquier sistema operativo (Linux, macOS, Windows, Docker).
- Detección y auto-instalación de `pytapo==3.4.30` si no está presente en el entorno.
- Eliminación de rutas fijas de desarrollo y configuración limpia de esquemas.
- Integración de pipeline de publicación automatizada para npm mediante GitHub Actions.
- Control bidireccional estable de reflector de luz blanca, telemetría de batería y sobrecalentamiento.

# 0.3.0-alpha.8

- Permitida la orden de encendido/apagado de `whiteLight` (`Luz blanca`) independientemente de `exposeSwitches`, permitiendo que el reflector responda al control nativo en Apple Home.
- Purgados de la base de datos de Camera.UI los sensores huérfanos residuales (sirena no instantánea e interruptores secundarios) para limpiar la vista de accesorios en HomeKit.

# 0.3.0-alpha.7

- Limpieza de entidades en HomeKit: se retira `SirenControl` para evitar confusión ya que el hardware de la C402 no admite pánico manual instantáneo por LAN.
- Vista unificada en la app Casa: solo se registran nativamente la Batería (`BatteryInfo`) y el Reflector (`LightControl`) directamente en la tarjeta de la cámara.
- Nuevo parámetro `exposeSwitches` (desactivado por defecto) para que los interruptores de detección, LED y micrófono no abarroten HomeKit con accesorios sueltos, reservándolos para integración MQTT/Home Assistant.

# 0.3.0-alpha.6

- Auditoría completa y física de las alertas de alarma, sirena, luz, detección de mascotas, vehículos y audio.
- Registro de `Sirena / Alarma` (`SirenControl`), consumido de inmediato y publicado nativamente en HomeKit por `HOMEKIT 4K`.
- Registro de interruptores para `Detección de mascotas habilitada`, `Detección de vehículos habilitada` y `Micrófono de cámara` (`SwitchControl`).
- Lectura y escritura bidireccional física confirmada en la cámara real para todas las entidades.
- Diagnóstico de estado de alarma (`alarm_mode`, `alarm_volume`) y audio en telemetría.
- Gestión de renovación automática de sesión (`retryStok=True`) en pytapo para evitar desconexiones por caducidad de stok.

# 0.3.0-alpha.5

- Integración de telemetría y sensores reales (batería, sobrecalentamiento, reflector de luz blanca, privacidad, LED, detección de movimiento y personas).
- Declaración en contrato de `SensorType.Battery`, `SensorType.Light`, `SensorType.Switch`, `SensorType.Problem`.
- Vinculación exitosa en vivo con Camera.UI y `HOMEKIT 4K PLUGIN CUI`.

# 0.3.0-alpha.4

Publicación explícita de la entrada de alta manual al iniciar. Diagnóstico de cantidad de campos y entradas sin exponer credenciales.
