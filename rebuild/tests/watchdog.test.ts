import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import { readFileSync } from 'node:fs';
import { registerHooks, syncBuiltinESMExports } from 'node:module';
import { test, type TestContext } from 'node:test';
import { setImmediate } from 'node:timers/promises';
import { API_EVENT } from '@camera.ui/sdk';
import { transformSync } from 'esbuild';

const sourceDirectory = new URL('../src/', import.meta.url).href;
const sourceImports = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL?.startsWith(sourceDirectory) && specifier.startsWith('./') && specifier.endsWith('.js')) {
      return nextResolve(specifier.slice(0, -3) + '.ts', context);
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith(sourceDirectory) && url.endsWith('.ts')) {
      const source = readFileSync(new URL(url), 'utf8');
      return { format: 'module', shortCircuit: true, source: transformSync(source, { loader: 'ts' }).code };
    }
    return nextLoad(url, context);
  },
});
const { default: Plugin } = await import('../src/index.ts');
const { cameraNativeId, parseProfiles } = await import('../src/profile.ts');
const { CameraTelemetry } = await import('../src/telemetry-session.ts');
sourceImports.deregister();

function setup(t: TestContext, owned = true) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const verifyPython = t.mock.method(childProcess, 'spawnSync', () => ({ status: 0 }));
  syncBuiltinESMExports();
  t.after(() => {
    verifyPython.mock.restore();
    syncBuiltinESMExports();
  });
  const startTelemetry = t.mock.method(CameraTelemetry.prototype, 'start', async () => {});
  t.mock.method(CameraTelemetry.prototype, 'stop', async () => {});

  const values = {
    name: 'Patio', host: 'camera.invalid', password: 'test-only',
    c120LightCameraId: 'external', c120LightHost: 'external.invalid',
  };
  const callbacks = new Map();
  const plugin = new Plugin({ log() {}, warn() {} } as never, {
    on: (event: string, callback: () => Promise<void>) => callbacks.set(event, callback),
  } as never, { values } as never);
  const camera = {
    id: owned ? 'owned' : 'external',
    nativeId: owned ? cameraNativeId(parseProfiles([values])[0]) : 'other-plugin',
    name: values.name,
    implement: t.mock.fn(async () => {}),
    connect: t.mock.fn(async () => {}),
    disconnect: t.mock.fn(async () => {}),
    streamSource: { probeStream: t.mock.fn(async () => ({ video: [{}], audio: [] })) },
  };
  const shutdown = () => callbacks.get(API_EVENT.SHUTDOWN)();
  t.after(shutdown);
  const advance = async (ms: number) => {
    t.mock.timers.tick(ms);
    await setImmediate();
  };

  return { plugin, camera, add: () => plugin.onCameraAdded(camera as never), advance, shutdown, startTelemetry };
}

test('C402 connects, tolerates two consecutive probe failures, and reconnects after the third', async t => {
  const { plugin, camera, add, advance } = setup(t);
  const { probeStream } = camera.streamSource;
  await add();
  await setImmediate();
  assert.equal(camera.implement.mock.callCount(), 1);
  assert.deepEqual(probeStream.mock.calls[0].arguments, [{ video: true, audio: true }, true]);
  assert.equal(camera.connect.mock.callCount(), 1);

  probeStream.mock.mockImplementationOnce(async () => { throw new Error('Temporary timeout'); });
  probeStream.mock.mockImplementationOnce(async () => ({ video: [], audio: [] }), 2);
  probeStream.mock.mockImplementationOnce(async () => { throw new Error('Temporary timeout'); }, 3);

  await advance(29_999);
  assert.equal(probeStream.mock.callCount(), 1);
  await advance(1);
  assert.equal(probeStream.mock.callCount(), 2);
  assert.equal(camera.disconnect.mock.callCount(), 0);
  await advance(5_000);
  assert.equal(probeStream.mock.callCount(), 3);
  assert.equal(camera.disconnect.mock.callCount(), 0);
  await advance(10_000);
  assert.equal(probeStream.mock.callCount(), 4);
  assert.equal(camera.disconnect.mock.callCount(), 1);

  await advance(20_000);
  assert.equal(camera.connect.mock.callCount(), 2);
  await plugin.onCameraReleased(camera.id);
  await advance(60_000);
  assert.equal(probeStream.mock.callCount(), 5);
  assert.equal(camera.connect.mock.callCount(), 2);
  assert.equal(camera.disconnect.mock.callCount(), 1);
});

test('release invalidates an in-flight probe before it can connect or schedule another probe', async t => {
  const { plugin, camera, add, advance } = setup(t);
  const { probeStream } = camera.streamSource;
  const probe = Promise.withResolvers<{ video: object[]; audio: object[] }>();
  probeStream.mock.mockImplementation(() => probe.promise);
  await add();
  assert.equal(probeStream.mock.callCount(), 1);
  await plugin.onCameraReleased(camera.id);
  probe.resolve({ video: [{}], audio: [] });
  await advance(60_000);
  assert.equal(camera.connect.mock.callCount(), 0);
  assert.equal(camera.disconnect.mock.callCount(), 0);
  assert.equal(probeStream.mock.callCount(), 1);
});

test('shutdown cancels the scheduled C402 probe', async t => {
  const { camera, add, advance, shutdown } = setup(t);
  await add();
  await setImmediate();
  await shutdown();
  await advance(60_000);
  assert.equal(camera.streamSource.probeStream.mock.callCount(), 1);
});

test('external C120 starts light-only telemetry without implementing or probing video', async t => {
  const { camera, add, advance, startTelemetry } = setup(t, false);
  await add();
  await advance(60_000);
  assert.equal(startTelemetry.mock.callCount(), 1);
  assert.equal(camera.implement.mock.callCount(), 0);
  assert.equal(camera.streamSource.probeStream.mock.callCount(), 0);
  assert.equal(camera.connect.mock.callCount(), 0);
  assert.equal(camera.disconnect.mock.callCount(), 0);
});
