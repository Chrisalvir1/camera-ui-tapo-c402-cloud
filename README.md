# Tapo C402 Cloud

Plugin de Camera.UI para recibir video y audio directo de cámaras Tapo compatibles y publicar controles de cámara. La luz, los interruptores y la telemetría se entregan a otras integraciones de Camera.UI; el puente HOMEKIT 4K puede exportar los interruptores a Home Assistant por MQTT.

[![Versión estable en npm](https://img.shields.io/npm/v/@chrisalvir1/camera-ui-tapo-c402-cloud?label=Tapo%20estable)](https://github.com/Chrisalvir1/camera-ui-tapo-c402-cloud/releases/latest)

## Versión estable v1.1.0

Recupera el Frame Worker de la C402 tras actualizar o reiniciar el plugin en caliente e incluye dependencias estables actualizadas: PyTapo 3.4.46, python-kasa 0.13.0, Camera.UI SDK 1.5.7, CLI 0.2.10 y TypeScript 7.1.2. Conserva perfiles, IDs, credenciales, fuentes de vídeo y emparejamientos. [Notas de versión](docs/RELEASE_NOTES_1.1.0.md).

## Actualización v1.0.8

Corrige la distribución de v1.0.7 para que el bundle que Camera.UI ejecuta use realmente `pytapo==3.4.32`. La dependencia se instala en un directorio privado nuevo, sin sobrescribir el entorno anterior. Los perfiles existentes conservan su ID, credenciales, puertos y preferencias; no requiere volver a adoptar cámaras ni reconfigurar HomeKit. [Notas de versión](docs/RELEASE_NOTES_1.0.8.md).

**Requisito:** el host Camera.UI debe usar Node >=26.13.1 y <27 antes de instalar esta versión.

## Alarma en Home Assistant

Activa **Exportar alarmas Tapo** en la configuración del plugin. Para la C402 se publican los controles que reporte el dispositivo. La C120 puede usar la misma función al asociar su ID de Camera.UI y su IP, siempre que su firmware entregue la configuración de alarma compatible.

- **Alarma por detección** arma o desarma la alerta automática.
- **Modo alarma luz** y **Modo alarma sonido** configuran las salidas que usa la cámara.
- **Alarma manual sin detección** inicia o detiene el aviso manual sin cambiar el estado de detección.

La alarma manual usa los modos que ya están configurados. Activa **Modo alarma sonido** si quieres oír la sirena. El firmware suele terminar el aviso después de unos 30 segundos y el switch vuelve a apagado; apagarlo antes envía la orden de detener. Este control no arma la detección.

Los controles de privacidad, movimiento, personas, mascotas, vehículos, LED y micrófono se publican por separado al activar **Exponer interruptores adicionales**.

## Configuración

Para leer controles Tapo se necesita la contraseña de la cuenta TP-Link ID guardada en Camera.UI y Python compatible. El plugin prepara las dependencias en un directorio privado por versión. El plugin no necesita publicar credenciales ni contraseñas en MQTT. Las lecturas por sí solas no accionan los controles.

## Desarrollo

El código activo se encuentra en `rebuild/`.

```sh
cd rebuild
npm install
npx tsc --noEmit -p tsconfig.json
npx cui bundle
```
