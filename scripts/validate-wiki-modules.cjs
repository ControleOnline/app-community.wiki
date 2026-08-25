const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const gitmodules = fs.readFileSync(path.join(root, '.gitmodules'), 'utf8');

const modules = [...gitmodules.matchAll(/\[submodule "([^"]+)"\][\s\S]*?path\s*=\s*(.+)\n\s*url\s*=\s*(.+)/g)]
  .map(match => ({
    name: match[1],
    path: match[2].trim(),
    url: match[3].trim(),
  }));

if (modules.length === 0) {
  throw new Error('app-community wiki must aggregate ui-* module wikis');
}

for (const module of modules) {
  const shortName = module.path.replace(/^modules\//, '');

  if (!/^modules\/[^/]+$/.test(module.path)) {
    throw new Error(`Module path must be direct modules/<module>: ${module.path}`);
  }

  if (shortName.startsWith('ui-') || shortName.startsWith('api-platform-')) {
    throw new Error(`Module path must not include repository prefix: ${module.path}`);
  }

  if (!module.url.startsWith('https://github.com/ControleOnline/ui-') || !module.url.endsWith('.wiki.git')) {
    throw new Error(`app-community wiki must only aggregate ui-* wikis: ${module.url}`);
  }

  const expectedSuffix = `/ui-${shortName}.wiki.git`;
  if (!module.url.endsWith(expectedSuffix)) {
    throw new Error(`Path ${module.path} must map to ${expectedSuffix}, got ${module.url}`);
  }
}

console.log(`Validated ${modules.length} app-community wiki modules.`);
