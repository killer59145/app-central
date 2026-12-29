const { ROOT, fs, path, createSandbox, runApp, assert, assertEqual } = require('./helpers');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'central.css'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');

assert(html.includes('href="central.css"'), 'La feuille App Central doit être chargée');
assert(html.includes('data-theme="light"'), 'Le thème clair doit être le thème de départ');
assert(html.includes('App Central — La maison, bien organisée'), 'La nouvelle identité doit être visible');
assert(html.includes('id="central-brand"'), 'La marque App Central doit être présente');
assert(css.includes('--central-primary: #0F766E'), 'La palette verte doit être définie');
assert(css.includes('--central-coral: #E76F51'), 'La palette corail doit être définie');
assert(css.includes('html[data-theme="dark"]'), 'Le mode nuit doit rester disponible');
assert(css.includes('#bottom-nav [data-tab].text-white'), 'La navigation active doit être mise en valeur');
assertEqual(css.split('{').length, css.split('}').length, 'Les accolades CSS doivent être équilibrées');
assert(!css.includes('https://'), 'Le nouveau style ne doit pas dépendre d’une ressource externe');
assertEqual(manifest.short_name, 'App Central', 'Le nom de l’application installée doit être App Central');
assertEqual(manifest.theme_color, '#F7F3EC', 'La couleur de la barre système doit suivre le thème clair');
assert(sw.includes("const SW_VERSION = 'v21'"), 'Le cache hors ligne doit être mis à jour');
assert(sw.includes("'central.css'"), 'Le nouveau style doit être inclus dans le shell hors ligne');

{
  const { sandbox } = createSandbox();
  const result = runApp(sandbox, `;(() => {
    const initial = state.themeMode;
    state.themeMode = 'light';
    const light = resolveEffectiveThemeMode();
    state.themeMode = 'dark';
    const dark = resolveEffectiveThemeMode();
    return { initial, light, dark };
  })()`);
  assertEqual(result.initial, 'light', 'Le nouveau projet doit démarrer en thème clair');
  assertEqual(result.light, 'light', 'Le thème jour doit rester sélectionnable');
  assertEqual(result.dark, 'dark', 'Le thème nuit doit rester sélectionnable');
}
