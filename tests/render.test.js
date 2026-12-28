import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

let server;
let App;

before(async () => {
  globalThis.window = {
    innerWidth: 1024,
    matchMedia: () => ({ matches: false }),
    ResizeObserver: class {
      observe() {}
      disconnect() {}
    },
  };
  globalThis.document = { createElement: () => ({ getContext: () => ({}) }) };

  server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  ({ default: App } = await server.ssrLoadModule('/src/App.jsx'));
});

after(async () => {
  await server?.close();
  delete globalThis.window;
  delete globalThis.document;
});

test('renders the application when WebGL is supported', () => {
  window.WebGLRenderingContext = function WebGLRenderingContext() {};
  const html = renderToString(React.createElement(App));
  assert.match(html, /THE LAST CHAPTER/);
  assert.match(html, /canvas-layer/);
  assert.match(html, /Navigation entre les scènes/);
});

test('renders the application with a fallback when WebGL is unavailable', () => {
  delete window.WebGLRenderingContext;
  const html = renderToString(React.createElement(App));
  assert.match(html, /THE LAST CHAPTER/);
  assert.match(html, /webgl-fallback/);
});
