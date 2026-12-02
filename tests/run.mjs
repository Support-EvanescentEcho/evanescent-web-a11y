// Prueba automática de las webs de la suite: axe-core (WCAG 2.2 A/AA) en claro, oscuro y alto contraste,
// reflujo a 320 y 375 px con texto al 200 % y más espaciado, y el comportamiento de la capa (enlace de salto,
// panel, Esc, preferencias compartidas entre webs).
//
// Sirve las carpetas hermanas como GitHub Pages: "/" es el portal (support-evanescentecho.github.io) y
// "/<repo>/" cada web y esta capa. Uso: `npm install && npm test` (SUITE_ROOT cambia la carpeta raíz).
// Usa el Chrome o Edge instalado; si no hay, el Chromium de `npx playwright-core install chromium`.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const here = dirname(fileURLToPath(import.meta.url));
const suiteRoot = resolve(process.env.SUITE_ROOT || join(here, '..', '..'));
const portalDir = 'support-evanescentecho.github.io';
const axeSource = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const PAGES = [
    '/index.html',
    '/install.html',
    '/trust.html',
    '/accessibility.html',
    '/hours-lived-web/index.html',
    '/hours-lived-web/propose.html',
    '/echoes-of-them-web/index.html',
    '/keepsake-web/index.html',
    '/komorebi-web/index.html',
    '/sill-web/index.html',
];

const MODES = [
    { name: 'claro', theme: 'light', prefs: {} },
    { name: 'oscuro', theme: 'dark', prefs: {} },
    { name: 'claro + alto contraste', theme: 'light', prefs: { contrast: true } },
    { name: 'oscuro + alto contraste', theme: 'dark', prefs: { contrast: true } },
];

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// --- Servidor estático con las rutas de GitHub Pages ---------------------------------------------------

const TYPES = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain',
};

function fileFor(urlPath) {
    const clean = decodeURIComponent(urlPath.split('?')[0]);
    const first = clean.split('/')[1];
    const base = first && existsSync(join(suiteRoot, first)) && first !== portalDir
        ? join(suiteRoot, first) : join(suiteRoot, portalDir);
    const rest = base.endsWith(portalDir) ? clean : clean.slice(first.length + 1);
    const file = resolve(base, '.' + (rest.endsWith('/') || rest === '' ? rest + '/index.html' : rest));
    return file.startsWith(base + sep) || file === base ? file : null;
}

const server = createServer(async (req, res) => {
    const file = fileFor(req.url);
    try {
        if (!file || !(await stat(file)).isFile()) throw new Error('not found');
        res.writeHead(200, { 'content-type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream' });
        res.end(await readFile(file));
    } catch {
        res.writeHead(404).end('not found');
    }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const origin = `http://127.0.0.1:${server.address().port}`;

// --- Navegador ----------------------------------------------------------------------------------------

async function launch() {
    for (const channel of ['chrome', 'msedge', undefined]) {
        try { return await chromium.launch({ channel }); } catch { /* el siguiente */ }
    }
    throw new Error('No hay Chrome, Edge ni Chromium: npx playwright-core install chromium');
}
const browser = await launch();

const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);
let checks = 0;

async function openPage(path, { theme = 'light', prefs = {}, width = 1280, height = 900 } = {}) {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme });
    await context.addInitScript(([t, p]) => {
        // Solo la primera vez: las páginas siguientes del mismo contexto conservan lo que se eligió
        try {
            if (localStorage.getItem('theme') === null) localStorage.setItem('theme', t);
            if (localStorage.getItem('ee-a11y-v1') === null) localStorage.setItem('ee-a11y-v1', JSON.stringify(p));
        } catch { /* sin almacenamiento */ }
    }, [theme, prefs]);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const response = await page.goto(origin + path, { waitUntil: 'load' });
    // Sin transiciones: un fundido a medias da falsos errores de contraste
    await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    return { context, page, response, errors };
}

async function axe(page) {
    await page.addScriptTag({ content: axeSource });
    return page.evaluate((tags) => window.axe.run(document, { runOnly: { type: 'tag', values: tags } }), AXE_TAGS);
}

// --- Por página ---------------------------------------------------------------------------------------

for (const path of PAGES) {
    if (!fileFor(path) || !existsSync(fileFor(path))) {
        console.log(`(sin ${path}: se salta)`);
        continue;
    }
    for (const mode of MODES) {
        const where = `${path} [${mode.name}]`;
        const { context, page, errors } = await openPage(path, mode);
        const result = await axe(page);
        checks++;
        for (const v of result.violations) {
            const targets = v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ');
            fail(where, `${v.id} (${v.impact}, ${v.nodes.length}): ${v.help} → ${targets}`);
        }
        if (mode.name === 'claro') {
            checks++;
            const base = await page.evaluate(() => ({
                lang: document.documentElement.getAttribute('lang'),
                skip: !!document.querySelector('.ee-a11y-skip'),
                triggers: document.querySelectorAll('.ee-a11y-trigger').length,
                floating: !!document.querySelector('.ee-a11y-trigger--floating'),
            }));
            if (!base.lang) fail(where, 'falta <html lang>');
            if (!base.skip) fail(where, 'falta el enlace de salto (¿no hay <main id>?)');
            if (base.triggers !== 1) fail(where, `${base.triggers} botones de accesibilidad (debe haber 1)`);
            if (base.floating) fail(where, 'el botón flota: falta [data-a11y-slot]');
            for (const e of errors) fail(where, `error de JavaScript: ${e}`);
        }
        await context.close();
    }
    // Reflujo: sin desplazamiento horizontal con el texto al 200 % y más espaciado
    for (const width of [320, 375]) {
        checks++;
        const where = `${path} [${width} px, texto 200 %]`;
        const { context, page } = await openPage(path, { width, height: 800, prefs: { text: '200', spacing: true } });
        const overflow = await page.evaluate(() => {
            const doc = document.scrollingElement || document.documentElement;
            if (doc.scrollWidth <= window.innerWidth + 1) return null;
            const wide = [...document.body.querySelectorAll('*')]
                .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed')
                .filter((el) => !el.closest('pre, code, table, [data-a11y-allow-scroll]'))
                .slice(0, 3)
                .map((el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''));
            return { scrollWidth: doc.scrollWidth, wide };
        });
        if (overflow) fail(where, `desplazamiento horizontal (${overflow.scrollWidth} px): ${overflow.wide.join(', ')}`);
        await context.close();
    }
}

// --- Comportamiento de la capa -------------------------------------------------------------------------

{
    checks++;
    const where = 'capa en el portal';
    const { context, page } = await openPage('/index.html');
    // El enlace de salto es lo primero con Tab y lleva al contenido
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement && document.activeElement.className);
    if (!String(first).includes('ee-a11y-skip')) fail(where, `lo primero con Tab es "${first}", no el enlace de salto`);

    // El panel se abre, tiene nombre, cambia el tamaño, se cierra con Esc y el foco vuelve al botón
    await page.click('.ee-a11y-trigger');
    const dialog = await page.evaluate(() => {
        const d = document.querySelector('.ee-a11y-dialog');
        const label = d && document.getElementById(d.getAttribute('aria-labelledby'));
        return { open: !!(d && d.open), name: label ? label.textContent.trim() : '' };
    });
    if (!dialog.open) fail(where, 'el panel no se abre');
    if (!dialog.name) fail(where, 'el panel no tiene nombre accesible');
    await page.check('input[name="ee-a11y-text"][value="150"]');
    await page.check('#ee-a11y-links');
    const applied = await page.evaluate(() => ({
        text: document.documentElement.getAttribute('data-a11y-text'),
        links: document.documentElement.getAttribute('data-a11y-links'),
        saved: JSON.parse(localStorage.getItem('ee-a11y-v1') || '{}'),
    }));
    if (applied.text !== '150' || applied.saved.text !== '150') fail(where, 'el tamaño de texto no se aplica o no se guarda');
    if (applied.links !== 'underline' || applied.saved.links !== true) fail(where, 'subrayar enlaces no se aplica o no se guarda');
    await page.keyboard.press('Escape');
    const closed = await page.evaluate(() => ({
        open: document.querySelector('.ee-a11y-dialog').open,
        focus: document.activeElement && document.activeElement.classList.contains('ee-a11y-trigger'),
    }));
    if (closed.open) fail(where, 'Esc no cierra el panel');
    if (!closed.focus) fail(where, 'al cerrar, el foco no vuelve al botón');

    // Las preferencias valen en las demás webs (mismo origen, misma clave)
    const other = await context.newPage();
    await other.goto(origin + '/sill-web/index.html');
    const shared = await other.evaluate(() => document.documentElement.getAttribute('data-a11y-text'));
    if (shared !== '150') fail(where, 'la preferencia no llega a otra web de la suite');

    // Restablecer lo borra todo
    await page.click('.ee-a11y-trigger');
    await page.click('.ee-a11y-dialog button.ee-a11y-btn:not(.ee-a11y-btn--primary)');
    const reset = await page.evaluate(() => ({
        text: document.documentElement.getAttribute('data-a11y-text'),
        saved: localStorage.getItem('ee-a11y-v1'),
    }));
    if (reset.text !== null || reset.saved !== null) fail(where, 'Restablecer no deja los valores por defecto');
    await context.close();
}

await browser.close();
server.close();

console.log(`\n${checks} comprobaciones en ${PAGES.length} páginas.`);
if (failures.length) {
    console.log(`\n${failures.length} fallos:`);
    for (const f of failures) console.log(' - ' + f);
    process.exit(1);
}
console.log('Sin fallos.');
