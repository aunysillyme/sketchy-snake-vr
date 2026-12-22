import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readDirection, pulseOnBite } from '../xr-input.mjs';

const stick = (handedness, ...axes) => ({ handedness, gamepad: { axes } });
const east = { x: 1, y: 0, z: 0 };
const north = { x: 0, y: 0, z: -1 };

test('the page loads the WebXR module instead of the missing global script', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const main = readFileSync(new URL('../main.js', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /examples\/js\/webxr\/VRButton/);
  assert.match(html, /type="module" src="main.js"/);
  assert.match(main, /import\(['"][^'"]+\/examples\/jsm\/webxr\/VRButton\.js['"]\)/);
});

test('left stick uses the dominant horizontal or depth axis, ignoring touchpad input', () => {
  assert.deepEqual(readDirection([stick('left', 0, 1, 0.3, -0.8)], east), north);
  assert.deepEqual(readDirection([stick('left', 0.7, 0.4)], north), east);
  assert.deepEqual(readDirection([stick('left', -0.8, 0)], north), { x: -1, y: 0, z: 0 });
  assert.deepEqual(readDirection([stick('left', 0, 1)], east), { x: 0, y: 0, z: 1 });
});

test('right stick climbs and dives and the stronger valid stick wins', () => {
  const up = stick('right', 0, 0, 0.2, -1);
  const left = stick('left', 0, -0.8);
  assert.deepEqual(readDirection([up, left], east), { x: 0, y: 1, z: 0 });
  assert.deepEqual(readDirection([left, up], east), { x: 0, y: 1, z: 0 });
  assert.deepEqual(readDirection([stick('right', 0, 1)], north), { x: 0, y: -1, z: 0 });
});

test('tracking without a stick, drift, and direct reversals do not steer', () => {
  assert.equal(readDirection([{}, stick('none', 0, -1), stick('left', 0.3, 0.1)], east), null);
  assert.equal(readDirection([stick('left', -1, 0)], east), null);
  assert.equal(readDirection([stick('right', 0, 1)], { x: 0, y: 1, z: 0 }), null);
});

test('a missing or disabled actuator cannot interrupt the bite', async () => {
  const pulses = [];
  const input = pulse => ({ gamepad: { hapticActuators: [{ pulse }] } });
  pulseOnBite([{}, input(() => { throw Error('session ended'); }),
    input(async () => { throw Error('unsupported'); }), input((...args) => pulses.push(args))]);
  assert.deepEqual(pulses, [[0.4, 60]]);
});
