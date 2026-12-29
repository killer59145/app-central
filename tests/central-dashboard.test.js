const { createSandbox, runApp, assert, assertEqual } = require('./helpers');

const CENTRAL_DOM = `
  const elements = {};
  const makeCentralElement = () => {
    const classes = new Set();
    return {
      textContent: '', innerHTML: '', value: '',
      classList: {
        toggle(name, force) { if (force === undefined ? !classes.has(name) : !!force) classes.add(name); else classes.delete(name); },
        contains(name) { return classes.has(name); },
      },
    };
  };
  ['central-dashboard', 'central-detail-bar', 'home-detailed-view', 'central-tasks-value', 'central-tasks-detail', 'central-agenda-value', 'central-agenda-detail', 'central-meals-value', 'central-meals-detail', 'central-groceries-value', 'central-groceries-detail', 'central-bills-value', 'central-bills-detail', 'central-greeting', 'central-subtitle', 'central-upcoming', 'central-family', 'central-notes'].forEach((id) => { elements[id] = makeCentralElement(); });
  document = { getElementById: (id) => elements[id] || null };
`;

{
  const { sandbox } = createSandbox();
  const result = runApp(sandbox, `${CENTRAL_DOM};(() => {
    const today = todayISO();
    state.tasks = [
      { id: 't1', title: 'Ranger', owner: 'Famille', recurrence: 'once', dueDate: today, done: false },
      { id: 't2', title: 'Tâche Hugo', owner: 'Hugo', recurrence: 'once', dueDate: today, done: true },
    ];
    state.agenda = [{ id: 'a1', title: 'Dentiste', date: addDaysISO(today, 1), time: '09:30', who: 'Hugo' }];
    state.meals[todayDayIndex()] = { lunch: 'Pâtes', dinner: 'Soupe' };
    state.groceries = [{ id: 'g1', text: 'Lait', checked: false }, { id: 'g2', text: 'Pain', checked: true }];
    state.stock = [];
    state.familyHub = { bills: [{ id: 'b1', name: 'Électricité', amount: 84.5, dueDate: addDaysISO(today, 2), paid: false }], health: [], maintenance: [], birthdays: [], contacts: [] };
    state.noteList = [{ id: 'n1', text: 'Ne pas oublier le lait', author: 'Maman', createdAt: '' }];
    renderCentralDashboard();
    return {
      tasks: elements['central-tasks-value'].textContent,
      tasksDetail: elements['central-tasks-detail'].textContent,
      agenda: elements['central-agenda-detail'].textContent,
      meals: elements['central-meals-value'].textContent,
      mealsDetail: elements['central-meals-detail'].textContent,
      groceries: elements['central-groceries-value'].textContent,
      bills: elements['central-bills-value'].textContent,
      billsDetail: elements['central-bills-detail'].textContent,
      upcoming: elements['central-upcoming'].innerHTML,
      family: elements['central-family'].innerHTML,
      notes: elements['central-notes'].innerHTML,
    };
  })()`);
  assertEqual(result.tasks, '1', 'Le Central doit compter les tâches restantes');
  assert(result.tasksDetail.includes('1/2'), 'Le Central doit afficher la progression des tâches');
  assert(result.agenda.includes('Dentiste') && result.agenda.includes('09:30'), 'Le Central doit afficher le prochain rendez-vous');
  assertEqual(result.meals, 'Pâtes', 'Le Central doit afficher le repas de midi');
  assert(result.mealsDetail.includes('Soupe'), 'Le Central doit afficher le repas du soir');
  assertEqual(result.groceries, '1', 'Le Central doit compter les articles non cochés');
  assertEqual(result.bills, '1', 'Le Central doit compter les factures à payer');
  assert(result.billsDetail.includes('84,50'), 'Le Central doit afficher le total des factures');
  assert(result.upcoming.includes('Dentiste'), 'L’aperçu des rendez-vous doit être rempli');
  assert(result.family.includes('Électricité'), 'L’aperçu Maison & famille doit être rempli');
  assert(result.notes.includes('Ne pas oublier le lait'), 'L’aperçu des notes doit être rempli');
}

{
  const { sandbox } = createSandbox();
  const result = runApp(sandbox, `${CENTRAL_DOM};(() => {
    const central = elements['central-dashboard'];
    const bar = elements['central-detail-bar'];
    const detailed = elements['home-detailed-view'];
    homeDetailedVisible = true;
    renderCentralView();
    const detailedState = { central: central.classList.contains('hidden'), bar: bar.classList.contains('hidden'), detailed: detailed.classList.contains('hidden') };
    homeDetailedVisible = false;
    renderCentralView();
    const centralState = { central: central.classList.contains('hidden'), bar: bar.classList.contains('hidden'), detailed: detailed.classList.contains('hidden') };
    return { detailedState, centralState };
  })()`);
  assert(result.detailedState.central && !result.detailedState.bar && !result.detailedState.detailed, 'La vue détaillée doit masquer le Central et afficher l’ancien accueil');
  assert(!result.centralState.central && result.centralState.bar && result.centralState.detailed, 'Le retour au Central doit restaurer l’écran central');
}

{
  const { sandbox } = createSandbox();
  const result = runApp(sandbox, `${CENTRAL_DOM};(() => {
    state.tasks = []; state.agenda = []; state.groceries = []; state.stock = []; state.noteList = [];
    state.familyHub = { bills: [], health: [], maintenance: [], birthdays: [], contacts: [] };
    saveState = () => true; showToast = () => {};
    addNote('Acheter du pain', 'Papa');
    return { text: state.noteList[0].text, author: state.noteList[0].author, html: elements['central-notes'].innerHTML };
  })()`);
  assertEqual(result.text, 'Acheter du pain', 'La note rapide doit enregistrer le texte');
  assertEqual(result.author, 'Papa', 'La note rapide doit enregistrer l’auteur');
  assert(result.html.includes('Acheter du pain'), 'La note rapide doit actualiser le Central');
}

{
  const { sandbox } = createSandbox();
  const result = runApp(sandbox, `;(() => {
    const calls = [];
    saveState = () => true;
    renderNavigation = () => {};
    renderAllTasksPage = () => calls.push('tasks');
    renderMealsAndGroceries = () => {};
    renderAgenda = () => {};
    renderAgendaMonth = () => {};
    renderStock = () => {};
    renderFamilyHub = () => {};
    renderCentralView = () => {};
    openTaskPlannerModal = () => calls.push('task-form');
    openQuickAgendaModal = () => calls.push('agenda-form');
    runCentralAction('task');
    runCentralAction('agenda');
    homeDetailedVisible = true;
    openCentralTab('tasks');
    return { calls, tab: state.activeTab, detailed: homeDetailedVisible };
  })()`);
  assert(result.calls.includes('task-form'), 'L’action rapide Tâche doit ouvrir le planificateur');
  assert(result.calls.includes('agenda-form'), 'L’action rapide RDV doit ouvrir le formulaire de rendez-vous');
  assert(result.calls.includes('tasks'), 'Le Central doit ouvrir la vue des tâches');
  assertEqual(result.tab, 'tasks', 'La navigation Central doit changer d’onglet');
  assertEqual(result.detailed, false, 'La navigation Central doit quitter la vue détaillée');
}
