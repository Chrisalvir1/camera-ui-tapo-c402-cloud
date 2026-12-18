# Tapo C402 Cloud v1.1.0-beta.1

Beta de mantenimiento con dependencias directas estables verificadas el 18 de diciembre de 2026.

| Componente | Estable v1.0.8 | Candidata |
|---|---|---|
| PyTapo | 3.4.32 | 3.4.45 |
| python-kasa | 0.12.0 | 0.13.0 |
| Camera.UI SDK | 1.4.11 | 1.5.6 |
| Camera.UI CLI | 0.1.9 | 0.2.9 |
| TypeScript | 7.0.2 | 7.1.2 |
| Tipos de Node | 26.6.6 | 26.6.12 |
| Node de CI | 26.13.1 | 26.15.1 LTS |

npm 12.2.3 y pip 26.3.1 se usan como herramientas de CI/publicación. La CLI estable declara internamente `ts-import 5.0.0-beta.1`, con TypeScript 5.9.3 aislado en el lockfile de la CLI; no se fuerza TypeScript 7 sobre ese par. El plugin no instala esa herramienta de compilación en Camera.UI.

Se conserva el nivel de protocolo 2 del bundle v1.0.8, la configuración persistida y los IDs existentes. No se vuelve a adoptar la cámara ni se cambia la topología HomeKit. El worker usa `pytapo-3.4.45-kasa-0.13.0` sin sobrescribir el entorno anterior.

La comprobación de CI incluye typecheck, pruebas de Node y del worker Python, creación del bundle oficial y verificación de que el ZIP incluye exactamente el worker y sus versiones fijadas. Las pruebas automatizadas no sustituyen una sesión real de video/audio y telemetría en Camera.UI. No accionar la alarma para esta validación.

La beta se publica en canal `beta`, sin modificar `latest`.
