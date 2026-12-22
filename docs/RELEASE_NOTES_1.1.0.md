# Tapo C402 Cloud v1.1.0

Versión estable basada en `v1.1.0-beta.3`, confirmada en operación real en Camera.UI.

## Cambios principales

- **Recuperación del Frame Worker en C402:** tras actualizar o reiniciar el plugin en caliente, el watchdog reconecta automáticamente al detectar vídeo y espera tres fallos consecutivos antes de desconectar.
- **Dependencias estables actualizadas:**

| Componente | Anterior (`v1.0.8`) | Nuevo (`v1.1.0`) |
| --- | --- | --- |
| PyTapo | 3.4.32 | 3.4.46 |
| python-kasa | 0.12.0 | 0.13.0 |
| Camera.UI SDK | 1.4.11 | 1.5.7 |
| Camera.UI CLI | 0.1.9 | 0.2.10 |
| TypeScript | 7.0.2 | 7.1.2 |
| Tipos de Node | 26.6.6 | 26.6.12 |
| Node de CI | 26.13.1 | 26.15.1 LTS |

- **Publicación segura con OIDC:** el workflow de publicación usa GitHub Actions OIDC Trusted Publishing con proveniencia SLSA, sin depender de `NPM_TOKEN`.
- **Compatibilidad conservada:** mantiene el nivel de protocolo 2, `engines.node >=26.13.1 <27`, `camera.ui >=2.3.0`, perfiles, IDs, credenciales, fuentes de vídeo y emparejamientos HomeKit existentes. El worker Python se instala en un directorio privado versionado sin sobrescribir el anterior.
