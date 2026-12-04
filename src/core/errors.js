export class CanvasCardError extends Error {
  constructor(message, code = 'CANVAS_CARD_ERROR', details = null) {
    super(message);
    this.name = 'CanvasCardError';
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends CanvasCardError {
  constructor(message, details = null) {
    super(message, 'VALIDATION_ERROR', details);
    this.name = 'ValidationError';
  }
}

export class LoadError extends CanvasCardError {
  constructor(message, details = null) {
    super(message, 'LOAD_ERROR', details);
    this.name = 'LoadError';
  }
}

export class RenderError extends CanvasCardError {
  constructor(message, details = null) {
    super(message, 'RENDER_ERROR', details);
    this.name = 'RenderError';
  }
}

/**
 * Soft-fail helper: run async fn, return fallback on error.
 * Never throws unless rethrow=true.
 */
export async function soft(fn, fallback = null, { rethrow = false, onError } = {}) {
  try {
    return await fn();
  } catch (err) {
    if (typeof onError === 'function') onError(err);
    if (rethrow) throw err;
    return fallback;
  }
}
