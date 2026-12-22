"""Check the exact Camera.UI package and embedded worker, without loading it."""

import json
import pathlib
import zipfile


ROOT = pathlib.Path(__file__).resolve().parent.parent
REBUILD = ROOT / "rebuild"
BUNDLE = REBUILD / "bundle"


def check(condition, message):
    if not condition:
        raise SystemExit(message)


manifest = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
active = json.loads((REBUILD / "package.json").read_text(encoding="utf-8"))
packaged = json.loads((BUNDLE / "package.json").read_text(encoding="utf-8"))
for key in ("name", "version", "engines"):
    check(manifest[key] == active[key] == packaged[key], f"Package mismatch: {key}")

version = active["version"]
for folder in (ROOT, REBUILD, BUNDLE):
    for name in ("README.md", "CHANGELOG.md"):
        check(version in (folder / name).read_text(encoding="utf-8"), f"{folder.name}/{name} misses {version}")

worker = (ROOT / "python/tapo_worker.py").read_text(encoding="utf-8")
for folder in (ROOT, REBUILD):
    embedded = (folder / "src/worker-source.ts").read_text(encoding="utf-8")
    literal = embedded.split("export const workerSource = ", 1)[1].strip().removesuffix(";")
    check(json.loads(literal) == worker, f"{folder.name} embeds a different Python worker")

pins = dict(line.split("==", 1) for line in (ROOT / "python/requirements.txt").read_text().splitlines() if line.strip())
check(packaged["cameraui"]["protocolLevel"] == 2, "Camera.UI bundle protocol changed")
with zipfile.ZipFile(BUNDLE / "bundle.zip") as archive:
    check(archive.testzip() is None, "Invalid ZIP checksum")
    check(bool(archive.read("contract.cjs")), "Missing Camera.UI contract")
    runtime = archive.read(packaged["main"].removeprefix("./")).decode("utf-8")
    check(f"pytapo-{pins['pytapo']}-kasa-{pins['python-kasa']}" in runtime, "Wrong private worker environment")
    for name, pin in pins.items():
        check(f"{name}=={pin}" in runtime, f"Missing {name}=={pin} in the runtime")
    # esbuild can emit the worker either as a quoted JS string or as a template literal.
    escaped = worker.replace(chr(92), chr(92) * 2).replace(chr(96), chr(92) + chr(96))
    escaped = escaped.replace(chr(36) + "{", chr(92) + chr(36) + "{")
    representations = (
        json.dumps(worker, ensure_ascii=True),
        json.dumps(worker, ensure_ascii=False),
        chr(96) + escaped + chr(96),
    )
    check(any(candidate in runtime for candidate in representations),
          "Canonical worker was not found in the final ZIP")
print(f"Verified {packaged['name']}@{version}: protocol 2, exact ZIP worker and pins {pins}")
