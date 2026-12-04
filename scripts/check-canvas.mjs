/** Soft postinstall check — does not fail install. */
import { canvasBackendInfo, getCanvas } from '../src/loaders/canvas.js';
try {
  getCanvas();
  const info = canvasBackendInfo();
  console.log(`[@onepunya/canvas-card] canvas backend: ${info.source} (${info.path})`);
} catch (e) {
  console.warn('[@onepunya/canvas-card]', e.message);
}
