import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const VITE_BIN = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');
const SCREENSHOTS_DIR = path.join(__dirname, '.screenshots');

const PLACEHOLDER_URL_PATTERNS = [
  /example\.com/i,
  /example\.org/i,
  /example\.net/i,
  /your-username/i,
  /placeholder/i,
  /onevrnt-dev\.giyugg\.org/i,
  /developers\.onevrnt\.ph/i,
];

const KEY_VISIBLE_PHRASES = [
  /oneVRNT Dev/i,
  /under oneVRNT/i,
  /oneVRNT/i,
  /Kyle A\. Acuña/i,
  /Darl Shanen Floresca/i,
  /Hezekiah Christal Dionisio/i,
  /John Gabriel L\. Gabon/i,
  /Accomplishments/i,
];

function findFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') {
        server.close(() => reject(new Error('Failed to determine free port')));
        return;
      }
      const { port } = address;
      server.close((err) => {
        if (err) {
          reject(err);
        } else {
          resolve(port);
        }
      });
    });
  });
}

function detectBrowserExecutable() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  try {
    const defaultPath = chromium.executablePath();
    if (defaultPath && fs.existsSync(defaultPath)) {
      return defaultPath;
    }
  } catch {
    // Fall through to descriptive error below.
  }

  throw new Error(
    'No Chromium executable found (checked local Edge/Chrome paths and Playwright default binary).',
  );
}

async function waitForServer(url, childProc, logs, timeoutMs = 20000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    if (childProc.exitCode !== null) {
      throw new Error(
        `Vite preview exited prematurely with code ${childProc.exitCode}.\n${logs.join('')}`,
      );
    }
    try {
      const res = await fetch(url);
      if (res.status === 200) {
        return;
      }
    } catch {
      // Server not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`Timed out waiting for Vite preview at ${url}.\n${logs.join('')}`);
}

async function terminateProcessTree(proc) {
  if (!proc || proc.pid === undefined || proc.exitCode !== null) {
    return;
  }

  try {
    proc.kill('SIGTERM');
  } catch {
    // Ignore and proceed to fallback.
  }

  const deadline = Date.now() + 2000;
  while (proc.exitCode === null && Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  if (proc.exitCode === null && process.platform === 'win32') {
    try {
      execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
    } catch {
      // Process already exited.
    }
  } else if (proc.exitCode === null) {
    try {
      proc.kill('SIGKILL');
    } catch {
      // Ignore.
    }
  }
}

async function auditLinks(page, baseUrl) {
  const links = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a')).map((el, index) => {
      const href = el.getAttribute('href');
      const text = (el.textContent ?? '').trim().replace(/\s+/g, ' ');
      let hashTargetExists = null;
      if (href && href.startsWith('#') && href.length > 1) {
        hashTargetExists = document.getElementById(href.slice(1)) !== null;
      }
      return { index, href, text, hashTargetExists };
    });
  });

  assert.ok(links.length > 0, 'Page must contain at least one <a> link');

  const baseOrigin = new URL(baseUrl).origin;

  for (const link of links) {
    assert.ok(
      typeof link.href === 'string' && link.href.trim().length > 0,
      `Link #${link.index} ("${link.text}") has an empty or missing href`,
    );

    const trimmed = link.href.trim();
    assert.notEqual(
      trimmed,
      '#',
      `Link #${link.index} ("${link.text}") has forbidden bare "#" href`,
    );

    if (trimmed.startsWith('#')) {
      assert.equal(
        link.hashTargetExists,
        true,
        `Hash link "${trimmed}" ("${link.text}") does not resolve to an existing DOM element id`,
      );
    } else if (trimmed.toLowerCase().startsWith('mailto:')) {
      const emailPart = trimmed.slice('mailto:'.length).split('?')[0].trim();
      assert.match(
        emailPart,
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        `Invalid mailto link "${trimmed}" on "${link.text}"`,
      );
    } else if (/^https?:\/\//i.test(trimmed)) {
      for (const pattern of PLACEHOLDER_URL_PATTERNS) {
        assert.ok(
          !pattern.test(trimmed),
          `External link "${trimmed}" matches forbidden placeholder/domain pattern ${pattern}`,
        );
      }
      const parsed = new URL(trimmed);
      assert.ok(
        parsed.hostname !== 'localhost' && parsed.hostname !== '127.0.0.1',
        `External link "${trimmed}" must not point to localhost`,
      );
    } else if (!trimmed.toLowerCase().startsWith('tel:')) {
      const resolvedUrl = new URL(trimmed, baseUrl);
      assert.equal(
        resolvedUrl.origin,
        baseOrigin,
        `Unexpected relative/custom link scheme "${trimmed}"`,
      );
      const res = await fetch(resolvedUrl.href);
      assert.equal(
        res.status,
        200,
        `Relative route "${trimmed}" returned HTTP ${res.status}`,
      );
    }
  }

  return links.length;
}

async function auditDesktopNavSingleLine(page) {
  const result = await page.evaluate(() => {
    const navLinks = Array.from(document.querySelectorAll('header nav a')).filter((el) => {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const href = el.getAttribute('href') ?? '';
      const hasBrandLogo = el.querySelector('svg') !== null && href === '#home';
      return (
        !hasBrandLogo &&
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        rect.width > 0 &&
        rect.height > 0
      );
    });

    const issues = [];
    for (const el of navLinks) {
      const text = (el.textContent ?? '').trim();
      const rect = el.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(el);
      const lineRects = Array.from(range.getClientRects()).filter(
        (r) => r.width > 0.5 && r.height > 0.5,
      );
      const distinctTops = [];
      for (const r of lineRects) {
        if (!distinctTops.some((top) => Math.abs(top - r.top) < 2)) {
          distinctTops.push(r.top);
        }
      }

      if (distinctTops.length !== 1) {
        issues.push(`Nav link "${text}" wrapped across ${distinctTops.length} lines`);
      }
      if (rect.left < 0 || rect.right > window.innerWidth) {
        issues.push(`Nav link "${text}" extends outside viewport (${rect.left}..${rect.right})`);
      }
      if (el.scrollWidth > el.clientWidth + 1) {
        issues.push(
          `Nav link "${text}" is horizontally clipped (scrollWidth=${el.scrollWidth} > clientWidth=${el.clientWidth})`,
        );
      }
    }

    return { count: navLinks.length, issues };
  });

  assert.ok(
    result.count >= 4,
    `Expected at least 4 visible desktop nav links in <header><nav>, found ${result.count}`,
  );
  assert.deepEqual(result.issues, [], `Desktop nav layout issues: ${result.issues.join('; ')}`);
}

async function testAccomplishmentFilters(page) {
  const section = page.locator('#accomplishments');
  const researchesBtn = section.getByRole('tab', { name: /Researches/i }).first();
  const allBtn = section.getByRole('tab', { name: /^All\b/i }).first();

  await researchesBtn.waitFor({ state: 'visible', timeout: 5000 });
  await allBtn.waitFor({ state: 'visible', timeout: 5000 });

  const beforeText = await section.innerText();

  await researchesBtn.click();
  const filteredText = await section.innerText();
  assert.ok(
    filteredText.trim().length > 0,
    'Accomplishments section became empty after clicking Researches filter',
  );
  assert.notEqual(
    filteredText,
    beforeText,
    'Clicking Researches filter did not change #accomplishments output',
  );

  await allBtn.click();
  const restoredText = await section.innerText();
  assert.equal(
    restoredText,
    beforeText,
    'Clicking All filter did not restore #accomplishments output',
  );
}

async function testCopyEmail(page) {
  const contactSection = page.locator('#contact');
  const copyButton = contactSection.getByRole('button', { name: /copy/i }).first();
  await copyButton.waitFor({ state: 'visible', timeout: 5000 });
  await copyButton.click();

  await page.waitForFunction(
    () => {
      const el = document.getElementById('contact');
      return el ? /copied|copy manually/i.test(el.innerText) : false;
    },
    { timeout: 3000 },
  );

  const contactText = await contactSection.innerText();
  assert.match(
    contactText,
    /copied|copy manually/i,
    'Copy Email button must display status feedback ("Copied" or manual fallback)',
  );
}

async function testMobileTabBar(page) {
  const tabBar = page.locator('nav.ios-tab-bar');
  await tabBar.waitFor({ state: 'visible', timeout: 5000 });

  const teamTab = tabBar.locator('a[href="#team"]');
  await teamTab.waitFor({ state: 'visible', timeout: 3000 });
  await teamTab.click();
  await page.waitForFunction(
    () => {
      const el = document.querySelector('nav.ios-tab-bar a[href="#team"]');
      return el?.getAttribute('aria-current') === 'page';
    },
    undefined,
    { timeout: 3000 },
  );

  const brandLink = page.locator('header a.ios-brand-pill');
  await brandLink.waitFor({ state: 'visible', timeout: 3000 });

  const themeToggle = page.locator('header button.ios-theme-toggle');
  await themeToggle.waitFor({ state: 'visible', timeout: 3000 });
}

async function runViewportSuite(browser, baseUrl, viewportConfig) {
  const { name, width, height } = viewportConfig;
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const httpErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err instanceof Error ? err.message : String(err));
  });
  page.on('requestfailed', (req) => {
    failedRequests.push(`${req.method()} ${req.url()} (${req.failure()?.errorText ?? 'failed'})`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400) {
      httpErrors.push(`${res.status()} ${res.url()}`);
    }
  });

  try {
    const response = await page.goto(baseUrl, { waitUntil: 'networkidle' });
    assert.ok(response !== null, `[${name}] Expected non-null navigation response`);
    assert.equal(response.status(), 200, `[${name}] Expected HTTP 200, got ${response.status()}`);

    await page.evaluate(() => document.fonts?.ready);

    const rootInfo = await page.evaluate(() => {
      const root = document.getElementById('root');
      return {
        exists: root !== null,
        htmlLen: root ? root.innerHTML.trim().length : 0,
        textLen: root ? (root.textContent ?? '').trim().length : 0,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        bodyText: document.body.innerText,
      };
    });

    assert.ok(rootInfo.exists, `[${name}] #root element not found`);
    assert.ok(rootInfo.htmlLen > 0 && rootInfo.textLen > 0, `[${name}] #root rendered empty`);
    assert.ok(
      rootInfo.scrollWidth <= rootInfo.innerWidth,
      `[${name}] Horizontal overflow detected: scrollWidth=${rootInfo.scrollWidth} > innerWidth=${rootInfo.innerWidth}`,
    );

    for (const pattern of KEY_VISIBLE_PHRASES) {
      assert.match(
        rootInfo.bodyText,
        pattern,
        `[${name}] Missing required visible copy matching ${pattern}`,
      );
    }

    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `${name}-top.png`) });
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${name}-full.png`),
      fullPage: true,
    });

    const linkCount = await auditLinks(page, baseUrl);
    console.log(`[PASS] [${name}] Audited ${linkCount} links, zero overflow, key copy present`);

    if (name === 'desktop') {
      await auditDesktopNavSingleLine(page);
      console.log('[PASS] [desktop] Nav links render on a single line without wrapping or clipping');

      await testAccomplishmentFilters(page);
      console.log('[PASS] [desktop] Accomplishment category filter pills work cleanly');

      await testCopyEmail(page);
      console.log('[PASS] [desktop] Copy Email button displays status feedback cleanly');
    } else {
      await testMobileTabBar(page);
      console.log('[PASS] [mobile] Mobile iOS tab bar, about pill, and theme toggle work cleanly');
    }

    assert.deepEqual(consoleErrors, [], `[${name}] Console errors: ${consoleErrors.join(' | ')}`);
    assert.deepEqual(pageErrors, [], `[${name}] Page errors: ${pageErrors.join(' | ')}`);
    assert.deepEqual(
      failedRequests,
      [],
      `[${name}] Failed requests: ${failedRequests.join(' | ')}`,
    );
    assert.deepEqual(httpErrors, [], `[${name}] HTTP >= 400 responses: ${httpErrors.join(' | ')}`);
    console.log(`[PASS] [${name}] Zero console errors, zero page errors, zero failed requests`);
  } finally {
    await context.close();
  }
}

async function main() {
  assert.ok(
    fs.existsSync(path.join(DIST_DIR, 'index.html')),
    'dist/index.html not found. Run build before tests/verify-browser.mjs.',
  );
  assert.ok(
    fs.existsSync(VITE_BIN),
    `Vite CLI not found at ${VITE_BIN}. Run package install first.`,
  );

  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

  const port = await findFreePort();
  const baseUrl = `http://127.0.0.1:${port}/`;
  const executablePath = detectBrowserExecutable();
  console.log(`Using browser executable: ${executablePath}`);

  const previewLogs = [];
  const previewProc = spawn(
    process.execPath,
    [VITE_BIN, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: ROOT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );

  previewProc.stdout?.on('data', (chunk) => previewLogs.push(chunk.toString()));
  previewProc.stderr?.on('data', (chunk) => previewLogs.push(chunk.toString()));

  let browser;
  try {
    await waitForServer(baseUrl, previewProc, previewLogs);
    console.log(`Vite preview serving ${baseUrl}`);

    browser = await chromium.launch({
      headless: true,
      executablePath,
    });

    await runViewportSuite(browser, baseUrl, { name: 'desktop', width: 1440, height: 900 });
    await runViewportSuite(browser, baseUrl, { name: 'mobile', width: 375, height: 812 });

    console.log(`Screenshots saved to ${SCREENSHOTS_DIR}`);
    console.log('All headless browser verification checks passed.');
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    await terminateProcessTree(previewProc);
  }
}

main().catch((error) => {
  console.error('[FAIL]', error instanceof Error ? error.stack ?? error.message : String(error));
  process.exit(1);
});
