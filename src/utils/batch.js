/**
 * Render many cards with limited concurrency (default 3).
 * @param {Array<() => Promise<any>>} tasks
 * @param {{ concurrency?: number }} [opts]
 * @returns {Promise<Array<{ ok: boolean, value?: any, error?: Error, index: number }>>}
 */
export async function batchRender(tasks, { concurrency = 3 } = {}) {
  if (!Array.isArray(tasks)) throw new TypeError('batchRender expects an array of functions');
  const limit = Math.max(1, Math.min(16, concurrency | 0 || 3));
  const results = new Array(tasks.length);
  let next = 0;

  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      const fn = tasks[i];
      try {
        const value = await fn();
        results[i] = { ok: true, value, index: i };
      } catch (error) {
        results[i] = { ok: false, error, index: i };
      }
    }
  }

  const workers = Array.from({ length: Math.min(limit, tasks.length) }, () => worker());
  await Promise.all(workers);
  return results;
}
