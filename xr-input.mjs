// xr-standard reserves axes 0 and 1 for the touchpad. Some controllers
// provide just the stick pair, and hand tracking has no gamepad at all.
export function readDirection(sources, current) {
  let strongest = 0.5;
  let direction = null;
  for (const source of sources) {
    const axes = source.gamepad?.axes;
    if (!axes || axes.length < 2) continue;
    const start = axes.length >= 4 ? 2 : 0;
    const x = axes[start], y = axes[start + 1];
    let axis, value;
    if (source.handedness === 'right') {
      axis = 'y';
      value = -y;
    } else if (source.handedness === 'left') {
      axis = Math.abs(x) > Math.abs(y) ? 'x' : 'z';
      value = axis === 'x' ? x : y;
    } else continue;
    if (Math.abs(value) <= strongest || current[axis] === -Math.sign(value)) continue;
    strongest = Math.abs(value);
    direction = { x: 0, y: 0, z: 0 };
    direction[axis] = Math.sign(value);
  }
  return direction;
}

export function pulseOnBite(sources) {
  for (const source of sources) {
    try {
      const actuator = source.gamepad?.hapticActuators?.[0];
      if (actuator?.pulse) Promise.resolve(actuator.pulse(0.4, 60)).catch(() => {});
    } catch {
      // Haptics can be unavailable as a session ends. Keep the game moving.
    }
  }
}
