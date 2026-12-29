const { ROOT, fs, path, assert, assertEqual } = require('./helpers');

const prototypeDir = path.join(ROOT, 'prototype');
const html = fs.readFileSync(path.join(prototypeDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(prototypeDir, 'styles.css'), 'utf8');
const app = fs.readFileSync(path.join(prototypeDir, 'app.js'), 'utf8');

for (const file of ['index.html', 'styles.css', 'app.js', 'README.md', 'preview-light.svg', 'preview-dark.svg']) {
  assert(fs.existsSync(path.join(prototypeDir, file)), `La maquette doit contenir ${file}`);
}

assert(html.startsWith('<!DOCTYPE html>'), 'La maquette doit utiliser le mode standard du navigateur');
new Function(app);
assertEqual(css.split('{').length, css.split('}').length, 'Les accolades CSS de la maquette doivent être équilibrées');
assert(!html.includes('https://') && !css.includes('https://') && !app.includes('https://'), 'La maquette ne doit dépendre d’aucune ressource externe');
assert(app.includes('app-central-studio-demo'), 'La maquette doit conserver ses données de démonstration locales');

for (const module of ['tasks', 'meals', 'groceries', 'agenda', 'budget', 'family', 'documents', 'projects', 'memory', 'timers', 'settings']) {
  assert(app.includes(`id: '${module}'`), `La maquette doit présenter le module ${module}`);
}

assert(html.includes('id="global-search"'), 'La recherche globale doit être présente');
assert(html.includes('id="modal"'), 'Les actions rapides doivent être présentes');
assert(app.includes('data-task-check'), 'Les tâches doivent être interactives');
assert(app.includes('data-grocery-check'), 'Les courses doivent être interactives');
assert(html.includes('id="theme-toggle"') && app.includes('function setTheme'), 'Le thème clair et sombre doit être interactif');
assert(html.includes('id="mode-toggle"') && app.includes('function setMode'), 'Les modes parent et Hugo doivent être présents');

for (const preview of ['preview-light.svg', 'preview-dark.svg']) {
  const svg = fs.readFileSync(path.join(prototypeDir, preview), 'utf8');
  assert(svg.startsWith('<svg') && svg.trim().endsWith('</svg>'), `${preview} doit être un SVG complet`);
  assertEqual((svg.match(/<g\b/g) || []).length, (svg.match(/<\/g>/g) || []).length, `${preview} doit avoir des groupes équilibrés`);
  assert(svg.includes('>Repas<') && !svg.includes('>REpas<'), `${preview} doit afficher Repas correctement`);
}
