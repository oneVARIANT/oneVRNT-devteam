import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const REFERENCE_REPO = 'P:\\Github Repositories\\onevrnt-website';

const FORBIDDEN_DOMAINS = [
  'onevrnt-dev.giyugg.org',
  'developers.onevrnt.ph',
];

function walkFiles(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  const results = [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function runCheck(name, fn) {
  fn();
  console.log(`[PASS] ${name}`);
}

function main() {
  console.log('Running static & data contract verification (tests/verify-data.mjs)...');

  runCheck('dist/index.html and dist/assets/ exist', () => {
    const distIndexPath = path.join(DIST_DIR, 'index.html');
    const distAssetsDir = path.join(DIST_DIR, 'assets');

    assert.ok(fs.existsSync(distIndexPath), `Missing built HTML: ${distIndexPath}`);
    assert.ok(fs.statSync(distIndexPath).isFile(), `Expected file at ${distIndexPath}`);

    assert.ok(fs.existsSync(distAssetsDir), `Missing built assets directory: ${distAssetsDir}`);
    assert.ok(fs.statSync(distAssetsDir).isDirectory(), `Expected directory at ${distAssetsDir}`);

    const assetFiles = walkFiles(distAssetsDir);
    assert.ok(assetFiles.length > 0, 'dist/assets/ must not be empty');
    assert.ok(
      assetFiles.some((file) => file.endsWith('.js')),
      'dist/assets/ must contain at least one compiled .js bundle',
    );
    assert.ok(
      assetFiles.some((file) => file.endsWith('.css')),
      'dist/assets/ must contain at least one compiled .css stylesheet',
    );
  });

  runCheck('index.html and dist/index.html use relative ./assets/ & ./favicon.svg paths with zero CDN fonts', () => {
    const rootIndexPath = path.join(ROOT_DIR, 'index.html');
    const distIndexPath = path.join(DIST_DIR, 'index.html');

    assert.ok(fs.existsSync(rootIndexPath), `Missing root index.html: ${rootIndexPath}`);
    const rootHtml = fs.readFileSync(rootIndexPath, 'utf8');
    const distHtml = fs.readFileSync(distIndexPath, 'utf8');

    assert.ok(
      rootHtml.includes('./favicon.svg'),
      'index.html must reference ./favicon.svg via a relative path',
    );
    assert.ok(
      distHtml.includes('./favicon.svg'),
      'dist/index.html must preserve relative ./favicon.svg reference',
    );
    assert.ok(
      distHtml.includes('./assets/'),
      'dist/index.html must reference built bundles with relative ./assets/ paths',
    );

    assert.ok(
      !/href=["']\/assets\//i.test(distHtml) && !/src=["']\/assets\//i.test(distHtml),
      'dist/index.html must not use root-absolute /assets/ paths',
    );
    assert.ok(
      !/href=["']\/favicon\.svg["']/i.test(distHtml),
      'dist/index.html must not use root-absolute /favicon.svg path',
    );
    assert.ok(
      !/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(rootHtml + '\n' + distHtml),
      'HTML must not include external Google Fonts CDN links',
    );
    assert.ok(
      !/rel=["']canonical["']|property=["']og:url["']/i.test(rootHtml + '\n' + distHtml),
      'HTML must not hardcode canonical or og:url domain metadata',
    );

    const distFavicon = path.join(DIST_DIR, 'favicon.svg');
    assert.ok(fs.existsSync(distFavicon), `Missing built favicon: ${distFavicon}`);
  });

  runCheck('dist/ HTML, JS, CSS, and SVG contain zero hardcoded deployment domains', () => {
    const textExtensions = new Set(['.html', '.js', '.css', '.svg', '.json', '.txt']);
    const distFiles = walkFiles(DIST_DIR).filter((file) =>
      textExtensions.has(path.extname(file).toLowerCase()),
    );

    assert.ok(distFiles.length > 0, 'Expected readable text assets in dist/');

    for (const file of distFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      for (const domain of FORBIDDEN_DOMAINS) {
        assert.ok(
          !content.includes(domain),
          `Forbidden hardcoded domain "${domain}" found in built artifact: ${path.relative(ROOT_DIR, file)}`,
        );
      }
    }
  });

  runCheck('src/data/team.ts includes all 4 required members (founder, darl, zeke, gab)', () => {
    const teamPath = path.join(SRC_DIR, 'data', 'team.ts');
    assert.ok(fs.existsSync(teamPath), `Missing team data module: ${teamPath}`);
    const teamSource = fs.readFileSync(teamPath, 'utf8');

    for (const memberId of ['founder', 'darl', 'zeke', 'gab']) {
      const idPattern = new RegExp(`id\\s*:\\s*['"]${memberId}['"]`);
      assert.ok(
        idPattern.test(teamSource),
        `src/data/team.ts must include member entry with id: '${memberId}'`,
      );
    }

    for (const displayName of [
      'Kyle A. Acuña',
      'Darl Shanen Floresca',
      'Hezekiah Christal Dionisio',
      'John Gabriel L. Gabon',
    ]) {
      assert.ok(
        teamSource.includes(displayName),
        `src/data/team.ts must reference "${displayName}"`,
      );
    }
  });

  runCheck('src/data/accomplishments.ts is non-empty and structured', () => {
    const accomplishmentsPath = path.join(SRC_DIR, 'data', 'accomplishments.ts');
    assert.ok(
      fs.existsSync(accomplishmentsPath),
      `Missing accomplishments data module: ${accomplishmentsPath}`,
    );
    const source = fs.readFileSync(accomplishmentsPath, 'utf8');
    assert.ok(source.trim().length > 0, 'src/data/accomplishments.ts must not be empty');

    const titleMatches = source.match(/\btitle\s*:\s*['"`]/g) ?? [];
    assert.ok(
      titleMatches.length >= 1,
      'src/data/accomplishments.ts must define at least one accomplishment item',
    );
  });

  runCheck('zero Lorem ipsum exists anywhere in src/ or index.html', () => {
    const filesToCheck = [
      ...walkFiles(SRC_DIR),
      path.join(ROOT_DIR, 'index.html'),
    ].filter((file) => fs.existsSync(file));

    for (const file of filesToCheck) {
      const content = fs.readFileSync(file, 'utf8');
      assert.ok(
        !/lorem\s+ipsum/i.test(content),
        `Forbidden "Lorem ipsum" placeholder found in ${path.relative(ROOT_DIR, file)}`,
      );
    }
  });

  runCheck('reference repository P:\\Github Repositories\\onevrnt-website has zero modifications', () => {
    assert.ok(
      fs.existsSync(REFERENCE_REPO),
      `Reference repository not found at ${REFERENCE_REPO}`,
    );
    const gitStatus = execFileSync('git', ['-C', REFERENCE_REPO, 'status', '--porcelain'], {
      encoding: 'utf8',
    });
    assert.equal(
      gitStatus.trim(),
      '',
      `Reference repository ${REFERENCE_REPO} has unexpected modifications:\n${gitStatus}`,
    );
  });

  console.log('All static & data contract checks passed.');
}

try {
  main();
} catch (error) {
  console.error('[FAIL]', error instanceof Error ? error.message : String(error));
  process.exit(1);
}
