const $ = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const isoDate = (date) => date.toISOString().slice(0, 10);
const today = isoDate(new Date());
const tomorrow = isoDate(new Date(Date.now() + 86400000));
const formatDate = (iso) => {
  if (!iso) return '';
  const date = new Date(`${iso}T12:00:00`);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
};

const demo = {
  tasks: [
    { id: 1, title: 'Ranger le salon', who: 'Famille', moment: 'Journée', done: false },
    { id: 2, title: 'Préparer le cartable', who: 'Hugo', moment: 'Soir', done: false },
    { id: 3, title: 'Lancer la lessive', who: 'Maman', moment: 'Matin', done: true },
    { id: 4, title: 'Sortir les poubelles', who: 'Papa', moment: 'Soir', done: false },
  ],
  agenda: [
    { id: 1, title: 'Dentiste Hugo', date: tomorrow, time: '09:30', who: 'Hugo' },
    { id: 2, title: 'Temps calme & lecture', date: today, time: '20:00', who: 'Famille' },
  ],
  meals: { lunch: 'Pâtes & légumes', dinner: 'Soupe maison' },
  groceries: [
    { id: 1, text: 'Lait', checked: false },
    { id: 2, text: 'Pain complet', checked: false },
    { id: 3, text: 'Pommes', checked: false },
    { id: 4, text: 'Café', checked: true },
  ],
  bills: [
    { id: 1, title: 'Électricité', meta: '84,50 € · échéance bientôt', who: 'Famille' },
    { id: 2, title: 'Internet', meta: '29,99 € · échéance bientôt', who: 'Famille' },
  ],
  family: [
    { id: 1, title: 'Entretien du chauffe-eau', meta: 'Prochain service · semaine prochaine', who: 'Maison' },
    { id: 2, title: 'Anniversaire de Hugo', meta: 'Cadeau à prévoir · 30 jours', who: 'Famille' },
    { id: 3, title: 'Rendez-vous dentiste', meta: 'Demain · 09:30', who: 'Santé' },
  ],
  documents: [
    { id: 1, title: 'Wi-Fi de la maison', meta: 'Nom du réseau et mot de passe', who: 'Pratique' },
    { id: 2, title: 'Numéros d’urgence', meta: 'Contacts à garder sous la main', who: 'Urgence' },
    { id: 3, title: 'Notice du four', meta: 'Manuel et réglages', who: 'Maison' },
  ],
  projects: [
    { id: 1, title: 'Peindre la chambre de Hugo', meta: 'Travaux · liste des courses', who: 'Projet' },
    { id: 2, title: 'Vacances d’été', meta: 'Réservations et valises', who: 'Projet' },
  ],
  memory: [
    { id: 1, title: 'Premier match de Hugo', meta: 'Souvenir familial · photo à ajouter', who: 'Mémoire' },
    { id: 2, title: 'Dimanche au marché', meta: 'Journal familial', who: 'Mémoire' },
  ],
  timers: [
    { id: 1, title: 'Chrono des pâtes', meta: '12 minutes · prêt', who: 'Cuisine' },
    { id: 2, title: 'Mission anti-bazar', meta: '7 minutes · disponible', who: 'Maison' },
  ],
  settings: [
    { id: 1, title: 'Apparence & confort', meta: 'Thème, texte et contraste', who: 'Réglages' },
    { id: 2, title: 'Sauvegardes', meta: 'Export, import et restauration', who: 'Réglages' },
  ],
  notes: [
    { id: 1, text: 'Ne pas oublier le lait', author: 'Maman' },
    { id: 2, text: 'Appeler mamie ce week-end', author: 'Papa' },
  ],
};

const modules = [
  { id: 'tasks', icon: '✓', label: 'Tâches', description: 'Tâches, responsables, routines et étoiles Hugo.', getItems: () => demo.tasks.map((item) => ({ id: item.id, title: item.title, meta: `${item.moment} • ${item.who}`, done: item.done })) },
  { id: 'meals', icon: '🍽', label: 'Repas & Nos plats', description: 'Menus de la semaine, plats, photos et étapes.', getItems: () => [{ id: 'lunch', title: demo.meals.lunch, meta: 'Midi · aujourd’hui' }, { id: 'dinner', title: demo.meals.dinner, meta: 'Soir · aujourd’hui' }] },
  { id: 'groceries', icon: '🛒', label: 'Courses & stock', description: 'Liste de courses, stock, scan et alertes.', getItems: () => demo.groceries.map((item) => ({ id: item.id, title: item.text, meta: item.checked ? 'Déjà dans le panier' : 'À racheter', done: item.checked })) },
  { id: 'agenda', icon: '📅', label: 'Agenda', description: 'Rendez-vous, récurrence et personnes.', getItems: () => demo.agenda.map((item) => ({ id: item.id, title: item.title, meta: `${formatDate(item.date)} • ${item.time} • ${item.who}` })) },
  { id: 'budget', icon: '💶', label: 'Budget & factures', description: 'Dépenses, abonnements, plafonds et factures.', getItems: () => demo.bills },
  { id: 'family', icon: '🏠', label: 'Maison & famille', description: 'Entretien, santé, contacts et anniversaires.', getItems: () => demo.family },
  { id: 'documents', icon: '📄', label: 'Documents & infos pratiques', description: 'Wi-Fi, adresses, notices et contacts d’urgence.', getItems: () => demo.documents },
  { id: 'projects', icon: '🚧', label: 'Projets & listes', description: 'Travaux, vacances, cadeaux et listes à préparer.', getItems: () => demo.projects },
  { id: 'memory', icon: '📖', label: 'Mémoire & photos', description: 'Journal familial et photos locales.', getItems: () => demo.memory },
  { id: 'timers', icon: '⏱', label: 'Chronos & missions', description: 'Chronos cuisine et mission anti-bazar.', getItems: () => demo.timers },
  { id: 'settings', icon: '⚙', label: 'Réglages & sauvegardes', description: 'Préférences, export, import et restauration.', getItems: () => demo.settings },
];

const state = { view: 'central', theme: 'light', mode: 'parent', query: '', modalType: 'task', currentModule: 'tasks' };
const STORAGE_KEY = 'app-central-studio-demo';

function loadDemo() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved) Object.assign(demo, saved);
  } catch {}
}
function saveDemo() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks: demo.tasks, agenda: demo.agenda, meals: demo.meals, groceries: demo.groceries, notes: demo.notes, documents: demo.documents, projects: demo.projects, memory: demo.memory, timers: demo.timers, settings: demo.settings, family: demo.family, bills: demo.bills }));
  } catch {}
}
function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add('hidden'), 2600);
}
function nextAgenda() {
  return demo.agenda.slice().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))[0];
}
function renderKpis() {
  const remaining = demo.tasks.filter((task) => !task.done).length;
  const next = nextAgenda();
  const groceries = demo.groceries.filter((item) => !item.checked).length;
  $('kpi-tasks').textContent = remaining;
  $('kpi-tasks-detail').textContent = 'à faire aujourd’hui';
  $('kpi-agenda').textContent = next ? formatDate(next.date) : 'Aucun';
  $('kpi-agenda-detail').textContent = next ? `${next.title} · ${next.time}` : 'Rien de prévu';
  $('kpi-meals').textContent = demo.meals.lunch || 'À définir';
  $('kpi-meals-detail').textContent = `Midi · ${demo.meals.dinner || 'soir à définir'}`;
  $('kpi-groceries').textContent = groceries;
  $('kpi-groceries-detail').textContent = 'articles à racheter';
  $('kpi-budget').textContent = demo.bills.length;
  $('kpi-budget-detail').textContent = 'factures à payer';
}
function renderToday() {
  const query = state.query.trim().toLowerCase();
  const tasks = demo.tasks.filter((task) => !query || `${task.title} ${task.who}`.toLowerCase().includes(query));
  $('today-list').innerHTML = tasks.length ? tasks.map((task) => `<div class="list-row ${task.done ? 'done' : ''}"><button class="check ${task.done ? 'done' : ''}" type="button" data-task-check="${task.id}" aria-label="${task.done ? 'Marquer à faire' : 'Marquer fait'}">✓</button><div><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.moment)} • ${escapeHtml(task.who)}</small></div><span class="badge">${task.done ? 'Fait' : 'À faire'}</span></div>`).join('') : '<p class="empty">Aucune tâche ne correspond à ta recherche.</p>';
}
function renderNextEvent() {
  const next = nextAgenda();
  $('next-event').innerHTML = next ? `<div class="list-row"><span class="badge">${escapeHtml(formatDate(next.date))}</span><div><strong>${escapeHtml(next.title)}</strong><small>${escapeHtml(next.time)} • ${escapeHtml(next.who)}</small></div></div>` : '<p class="empty">Aucun rendez-vous à venir.</p>';
}
function renderMeals() {
  $('meal-card').innerHTML = `<div class="meal-line"><span>Midi</span><strong>${escapeHtml(demo.meals.lunch || 'À définir')}</strong></div><div class="meal-line"><span>Soir</span><strong>${escapeHtml(demo.meals.dinner || 'À définir')}</strong></div>`;
}
function renderFamily() {
  $('family-card').innerHTML = demo.family.slice(0, 3).map((item) => `<div class="list-row"><span class="badge">${escapeHtml(item.who)}</span><div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.meta)}</small></div></div>`).join('') || '<p class="empty">Rien à venir pour le moment.</p>';
}
function renderNotes() {
  $('notes-list').innerHTML = demo.notes.length ? demo.notes.slice(0, 4).map((note) => `<div class="list-row"><div><strong>${escapeHtml(note.text)}</strong><small>${escapeHtml(note.author)}</small></div></div>`).join('') : '<p class="empty">Aucune note pour le moment.</p>';
}
function renderModuleGrid() {
  const query = state.query.trim().toLowerCase();
  const visible = modules.filter((module) => !query || `${module.label} ${module.description}`.toLowerCase().includes(query));
  $('module-grid').innerHTML = visible.length ? visible.map((module) => `<button class="module-tile" type="button" data-module="${module.id}"><span class="module-icon">${module.icon}</span><strong>${escapeHtml(module.label)}</strong><small>${escapeHtml(module.getItems().length)} élément(s) · ouvrir →</small></button>`).join('') : '<p class="empty">Aucun carnet ne correspond à ta recherche.</p>';
}
function renderAll() {
  renderKpis();
  renderToday();
  renderNextEvent();
  renderMeals();
  renderFamily();
  renderNotes();
  renderModuleGrid();
}
function showCentral() {
  state.view = 'central';
  $('central-view').classList.remove('hidden');
  $('module-view').classList.add('hidden');
  $('page-title').textContent = 'Central';
  $('page-subtitle').textContent = 'Tout ce qui compte, au même endroit.';
  document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.view === 'central'));
  renderAll();
  window.scrollTo(0, 0);
}
function moduleRows(module) {
  const items = module.getItems();
  if (!items.length) return '<p class="empty">Ce carnet est vide pour le moment.</p>';
  return items.map((item) => {
    const check = module.id === 'tasks' ? `data-task-check="${item.id}"` : module.id === 'groceries' ? `data-grocery-check="${item.id}"` : '';
    const control = check ? `<button class="check ${item.done ? 'done' : ''}" type="button" ${check} aria-label="Changer l’état">✓</button>` : `<span class="badge">${escapeHtml(item.who || module.label)}</span>`;
    return `<div class="list-row ${item.done ? 'done' : ''}">${control}<div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.meta || '')}</small></div></div>`;
  }).join('');
}
function openModule(id) {
  const module = modules.find((item) => item.id === id);
  if (!module) return;
  state.view = 'module';
  state.currentModule = id;
  $('central-view').classList.add('hidden');
  $('module-view').classList.remove('hidden');
  $('page-title').textContent = module.label;
  $('page-subtitle').textContent = module.description;
  $('module-kicker').textContent = `${module.icon} CARNET`;
  $('module-title').textContent = module.label;
  $('module-description').textContent = module.description;
  $('module-count').textContent = `${module.getItems().length} élément(s)`;
  $('module-content').innerHTML = moduleRows(module);
  document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.module === id));
  window.scrollTo(0, 0);
}
function openModal(type) {
  state.modalType = type === 'module-add' ? state.currentModule : type;
  const labels = { task: 'Nouvelle tâche', agenda: 'Nouveau rendez-vous', meal: 'Choisir le repas', grocery: 'Ajouter une course', note: 'Nouvelle note', document: 'Nouveau document', project: 'Nouveau projet' };
  const module = modules.find((item) => item.id === state.modalType);
  $('modal-title').textContent = module ? `Ajouter : ${module.label}` : labels[type] || 'Ajouter';
  $('modal-input').value = '';
  $('modal-input').placeholder = module ? 'Titre de l’élément…' : 'Titre ou information…';
  $('modal').classList.remove('hidden');
  $('modal-input').focus();
}
function closeModal() {
  $('modal').classList.add('hidden');
}
function setTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  $('theme-toggle').textContent = theme === 'light' ? '🌙 Nuit' : '☀️ Jour';
  $('theme-toggle-top').textContent = theme === 'light' ? '🌙' : '☀️';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'light' ? '#F5F7FA' : '#101827');
}
function setMode(mode) {
  state.mode = mode;
  document.body.classList.toggle('kid-mode', mode === 'hugo');
  $('mode-toggle').textContent = mode === 'parent' ? '👤 Parent' : '🚀 Hugo';
}
function addToCollection(type, title, who) {
  const collections = { documents: demo.documents, projects: demo.projects, memory: demo.memory, timers: demo.timers, settings: demo.settings, family: demo.family, budget: demo.bills };
  if (collections[type]) collections[type].unshift({ id: Date.now(), title, meta: who, who });
}
function submitModal(event) {
  event.preventDefault();
  const title = $('modal-input').value.trim();
  if (!title) return;
  const who = $('modal-who').value;
  const type = state.modalType;
  if (type === 'task' || type === 'tasks') demo.tasks.unshift({ id: Date.now(), title, who, moment: 'Journée', done: false });
  else if (type === 'agenda') demo.agenda.push({ id: Date.now(), title, date: today, time: '18:30', who });
  else if (type === 'meal' || type === 'meals') demo.meals.lunch = title;
  else if (type === 'grocery' || type === 'groceries') demo.groceries.unshift({ id: Date.now(), text: title, checked: false });
  else if (type === 'note' || type === 'notes') demo.notes.unshift({ id: Date.now(), text: title, author: who });
  else if (type === 'document' || type === 'documents') demo.documents.unshift({ id: Date.now(), title, meta: who, who });
  else if (type === 'project' || type === 'projects') demo.projects.unshift({ id: Date.now(), title, meta: who, who });
  else addToCollection(type, title, who);
  saveDemo();
  closeModal();
  renderAll();
  if (state.view === 'module') openModule(state.currentModule);
  showToast('✓ Élément ajouté à la démo');
}

loadDemo();
renderAll();
setTheme('light');
setMode('parent');

$('theme-toggle').addEventListener('click', () => setTheme(state.theme === 'light' ? 'dark' : 'light'));
$('theme-toggle-top').addEventListener('click', () => setTheme(state.theme === 'light' ? 'dark' : 'light'));
$('mode-toggle').addEventListener('click', () => setMode(state.mode === 'parent' ? 'hugo' : 'parent'));
$('module-back').addEventListener('click', showCentral);
$('modal-close').addEventListener('click', closeModal);
$('modal-cancel').addEventListener('click', closeModal);
$('modal').addEventListener('click', (event) => { if (event.target === $('modal')) closeModal(); });
$('modal-form').addEventListener('submit', submitModal);
$('note-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = $('note-input');
  const text = input.value.trim();
  if (!text) return;
  demo.notes.unshift({ id: Date.now(), text, author: $('note-author').value });
  input.value = '';
  saveDemo();
  renderNotes();
  showToast('✓ Note ajoutée');
});
$('global-search').addEventListener('input', (event) => {
  state.query = event.target.value;
  renderToday();
  renderModuleGrid();
});
$('global-search').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || !state.query.trim()) return;
  const query = state.query.trim().toLowerCase();
  const module = modules.find((item) => `${item.label} ${item.description}`.toLowerCase().includes(query));
  if (module) openModule(module.id);
});
document.addEventListener('click', (event) => {
  const groceryCheck = event.target.closest('[data-grocery-check]');
  if (groceryCheck) {
    const grocery = demo.groceries.find((item) => String(item.id) === groceryCheck.dataset.groceryCheck);
    if (grocery) grocery.checked = !grocery.checked;
    saveDemo();
    renderAll();
    if (state.view === 'module') openModule(state.currentModule);
    return;
  }
  const check = event.target.closest('[data-task-check]');
  if (check) {
    const task = demo.tasks.find((item) => String(item.id) === check.dataset.taskCheck);
    if (task) task.done = !task.done;
    saveDemo();
    renderAll();
    if (state.view === 'module') openModule(state.currentModule);
    return;
  }
  const action = event.target.closest('[data-action]');
  if (action) { openModal(action.dataset.action); return; }
  const moduleButton = event.target.closest('[data-module]');
  if (moduleButton) { openModule(moduleButton.dataset.module); return; }
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) showCentral();
});
