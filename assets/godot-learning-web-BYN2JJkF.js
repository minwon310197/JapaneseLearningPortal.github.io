async function downloadParts(url, sizes, options, advance) {
  const type = url.endsWith(".wasm") ? "application/wasm" : "application/octet-stream";
  const tasks = sizes.map(async (size, index2) => {
    var _a;
    const part = url.replace(/\.(wasm|pck)$/, `.part${index2}.$1`);
    let reported = 0;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response2 = await fetch(part, options);
        if (!response2.ok) throw Error(`HTTP ${response2.status}`);
        const bytes = new Uint8Array(size);
        const reader = (_a = response2.body) == null ? void 0 : _a.getReader();
        let offset = 0;
        while (reader) {
          const { value, done } = await reader.read();
          if (done) break;
          if (offset + value.length > size) {
            await reader.cancel();
            throw Error("Oversized game resource");
          }
          bytes.set(value, offset);
          offset += value.length;
          advance(Math.max(0, offset - reported));
          reported = Math.max(offset, reported);
        }
        if (offset !== size) throw Error("Incomplete game resource");
        return bytes;
      } catch (error) {
        if (options.signal.aborted || attempt || !navigator.onLine) throw error;
      }
    }
  });
  let index = 0;
  const complete = Promise.all(tasks);
  const stream = new ReadableStream({
    async pull(controller) {
      controller.enqueue(await tasks[index++]);
      if (index === tasks.length) controller.close();
    }
  });
  const response = new Response(stream, { headers: { "Content-Type": type } });
  const result = type === "application/wasm" && WebAssembly.compileStreaming ? WebAssembly.compileStreaming(response) : response.arrayBuffer().then((bytes) => type === "application/wasm" ? WebAssembly.compile(bytes) : bytes);
  return (await Promise.all([result, complete]))[0];
}
const parts = JSON.parse('{"index.wasm":[6362834,6362834,6362835,6362834,6362834,6362835],"index.pck":[2028976,2028976,2028976]}');
const directory = "game/learning/3aa1167b763e6c4d";
const resources = /* @__PURE__ */ new Map();
let expiry;
let shellWarmed = false;
function acquire(name, notify, speculative = false) {
  const url = new URL(`${directory}/${name}`, document.baseURI).href;
  let entry = resources.get(url);
  if (!entry) {
    let advance = function(bytes) {
      clearTimeout(timer);
      timer = setTimeout(() => controller.abort(), 6e4);
      entry.loaded += bytes;
      for (const listener of entry.listeners) listener(entry.loaded);
    };
    entry = { loaded: 0, listeners: /* @__PURE__ */ new Set() };
    resources.set(url, entry);
    const controller = new AbortController();
    entry.abort = () => controller.abort();
    let timer;
    advance(0);
    const options = { credentials: "omit", redirect: "error", signal: controller.signal, priority: speculative ? "low" : "auto" };
    const full = (report = advance) => fetch(url, options).then(async (response) => {
      if (!response.ok) throw new Error(`Godot ${name}: HTTP ${response.status}`);
      const wasm = name === "index.wasm";
      if (response.body && typeof TransformStream !== "undefined") {
        const body = response.body.pipeThrough(new TransformStream({
          transform(chunk, output) {
            report(chunk.byteLength);
            output.enqueue(chunk);
          }
        }));
        const measured = new Response(body, { headers: { "Content-Type": wasm ? "application/wasm" : "application/octet-stream" } });
        if (wasm && WebAssembly.compileStreaming) return WebAssembly.compileStreaming(measured);
        response = measured;
      }
      const bytes = await response.arrayBuffer();
      if (bytes.byteLength > entry.loaded) advance(bytes.byteLength - entry.loaded);
      return wasm ? WebAssembly.compile(bytes) : bytes;
    });
    async function load() {
      if (!parts[name] || typeof ReadableStream === "undefined") return full();
      const batch = new AbortController();
      const cancel = () => batch.abort();
      controller.signal.addEventListener("abort", cancel, { once: true });
      try {
        return await downloadParts(url, parts[name], { ...options, signal: batch.signal }, advance);
      } catch (error) {
        cancel();
        if (controller.signal.aborted || !navigator.onLine) throw error;
        const highWater = entry.loaded;
        let received = 0;
        return full((bytes) => {
          received += bytes;
          advance(Math.max(0, received - Math.max(highWater, entry.loaded)));
        });
      } finally {
        controller.signal.removeEventListener("abort", cancel);
      }
    }
    entry.promise = load().catch((error) => {
      if (resources.get(url) === entry) resources.delete(url);
      throw error;
    }).finally(() => {
      clearTimeout(timer);
      entry.listeners.clear();
      entry.done = true;
    });
  }
  if (notify) {
    notify(entry.loaded);
    if (!entry.done) entry.listeners.add(notify);
  }
  clearTimeout(expiry);
  expiry = setTimeout(() => resources.clear(), 18e4);
  return entry.promise;
}
function loadGameAssets(group, onBytes) {
  const names = ["index.wasm", "index.pck"];
  if (group === "play" || group === "study") names.push(`index.${group}.pck`);
  const sizes = names.map(() => 0);
  return Promise.all(names.map((name, index) => acquire(name, (bytes) => {
    sizes[index] = bytes;
    onBytes(sizes.reduce((sum, size) => sum + size, 0));
  })));
}
function getLearningFrameUrl() {
  window.n4LoadGameAssets = loadGameAssets;
  return new URL(`${directory}/index.html`, document.baseURI);
}
function retryPendingGameAssets() {
  for (const [url, entry] of resources) {
    if (entry.done) continue;
    resources.delete(url);
    entry.abort();
  }
}
function warmLearningEngine() {
  const network = navigator.connection;
  if (!navigator.onLine || (network == null ? void 0 : network.saveData) || /2g|3g/.test(network == null ? void 0 : network.effectiveType) || (network == null ? void 0 : network.type) === "cellular" || navigator.deviceMemory <= 2) return;
  if (document.visibilityState !== "visible") return;
  const route = location.hash;
  const group = /^#\/practice(?:[/?]|$)/.test(route) ? "study" : /^#\/trainer\//.test(route) ? "play" : "";
  prepareGameAssets(group);
}
function prepareGameAssets(group) {
  if (group && !shellWarmed) {
    shellWarmed = true;
    for (const name of ["index.html", "index.js"]) {
      const url = new URL(`${directory}/${name}`, document.baseURI);
      fetch(url, { cache: "force-cache", priority: "high" }).then((response) => {
        if (!response.ok) throw Error("Game shell unavailable");
        return response.arrayBuffer();
      }).catch(() => {
        shellWarmed = false;
      });
    }
  }
  const files = group ? ["index.wasm", "index.pck", `index.${group}.pck`] : ["index.wasm"];
  for (const name of files) acquire(name, null, !group).catch(() => {
  });
}
export {
  getLearningFrameUrl as g,
  prepareGameAssets as p,
  retryPendingGameAssets as r,
  warmLearningEngine as w
};
