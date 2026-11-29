import { fireEvent, render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { applyMiddleware, legacy_createStore as createStore } from 'redux';
import { thunk } from 'redux-thunk';
import App from './App';
import Home from './pages/Home';
import rootReducer from './Redux/rootReducer';
import loggerMiddleware from './Redux/loggerMiddleware';

const testSession = { isAuthenticated: true, user: { username: 'test' }, users: [] };

test('actualise le compteur des championnats après une nouvelle tentative', async () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const auth = { ...initialState.auth, users: [{ username: 'fifa-test', password: 'test' }] };
  const store = createStore(rootReducer, { ...initialState, auth }, applyMiddleware(thunk, loggerMiddleware));
  const originalFetch = global.fetch;
  const clock = jest.spyOn(Date, 'now').mockReturnValue(new Date(2026, 10, 29, 12).getTime());
  global.fetch = jest.fn()
    .mockRejectedValueOnce(new TypeError('Réseau indisponible'))
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        leagues: [
          { id: '700', slug: 'eng.1', name: 'English Premier League', active: true },
          { id: '710', slug: 'fra.1', name: 'French Ligue 1', active: true },
        ],
      }),
    });

  try {
    render(
      <Provider store={store}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </MemoryRouter>
      </Provider>
    );
    expect(global.fetch).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText('Nom utilisateur'), { target: { value: 'fifa-test' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'test' } });
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
    expect(screen.getByRole('heading', { name: 'Accueil' })).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByText('Aucun match à venir.')).toBeInTheDocument();
    const matchCounter = screen.getByText('Matchs à venir', { selector: 'dt' }).parentElement;
    expect(within(matchCounter).getByText('0')).toBeInTheDocument();
    const counter = screen.getByText('Championnats', { selector: 'dt' }).parentElement;
    expect(within(counter).getByText('4')).toBeInTheDocument();
    expect(await screen.findByRole('alert')).toHaveTextContent('Impossible de joindre');

    fireEvent.click(screen.getByRole('button', { name: 'Réessayer' }));

    expect(await within(counter).findByText('5')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    const { leagues, clubs, players, matchs } = store.getState();
    expect(leagues.leagues).toContainEqual(expect.objectContaining({ id: 1, name: 'Premier League' }));
    expect(leagues.leagues).toContainEqual(expect.objectContaining({ id: 3, name: 'Botola Pro' }));
    for (const club of clubs.clubs) {
      expect(leagues.leagues.some(league => league.id === club.leagueId)).toBe(true);
    }
    for (const player of players.players) {
      expect(clubs.clubs.some(club => club.id === player.clubId)).toBe(true);
    }
    for (const match of matchs.matchs) {
      const leagueClubs = clubs.clubs.filter(club => club.leagueId === match.leagueId);
      expect(leagueClubs.map(club => club.id)).toEqual(
        expect.arrayContaining([match.homeClubId, match.awayClubId])
      );
      expect(match.homeClubId).not.toBe(match.awayClubId);
    }
  } finally {
    clock.mockRestore();
    global.fetch = originalFetch;
  }
});

test('compte tous les matchs futurs et affiche les cinq premiers dans l’ordre', () => {
  const clock = jest.spyOn(Date, 'now').mockReturnValue(new Date(2026, 10, 29, 12).getTime());
  const state = rootReducer(undefined, { type: '@@test' });
  const match = state.matchs.matchs[0];
  const fixtures = [
    { date: '2026-12-05' },
    { date: '2026-11-29', time: '15:00' },
    { date: '2026-11-29', time: '11:00' },
    { date: '2026-12-01' },
    { date: '2026-12-02' },
    { date: '2026-11-29', time: '13:00' },
    { date: '2026-11-29' },
    { date: '2026-12-01', status: 'Terminé' },
  ].map((fields, id) => ({ ...match, id, status: 'À venir', ...fields }));
  const testStore = createStore(rootReducer, { ...state, matchs: { matchs: fixtures } });

  try {
    render(<Provider store={testStore}><Home /></Provider>);
    const counter = screen.getByText('Matchs à venir').parentElement;
    expect(within(counter).getByText('6')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').map(item => item.textContent.split(' · ')[1])).toEqual([
      '2026-11-29 à 13:00', '2026-11-29 à 15:00', '2026-11-29', '2026-12-01', '2026-12-02',
    ]);
  } finally {
    clock.mockRestore();
  }
});

test('permet d’ajouter, modifier et consulter un championnat pendant le chargement', async () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const testStore = createStore(rootReducer, { ...initialState, auth: testSession }, applyMiddleware(thunk, loggerMiddleware));
  const fetchBeforeTest = global.fetch;
  let finishRequest;
  global.fetch = jest.fn(() => new Promise(resolve => { finishRequest = resolve; }));

  try {
    render(
      <Provider store={testStore}>
        <MemoryRouter initialEntries={['/leagues']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </MemoryRouter>
      </Provider>
    );
    fireEvent.click(screen.getByRole('link', { name: 'Ajouter un championnat' }));
    fireEvent.change(screen.getByLabelText('Nom du championnat'), { target: { value: 'Championnat Atlas' } });
    fireEvent.change(screen.getByLabelText('Pays'), { target: { value: 'Maroc' } });
    fireEvent.change(screen.getByLabelText('Nom de la saison'), { target: { value: 'Saison 2026-2027' } });
    fireEvent.change(screen.getByLabelText('Année'), { target: { value: '2026' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(screen.getByText(/Total des championnats/)).toHaveTextContent('5');

    fireEvent.click(screen.getByRole('link', { name: 'Modifier Championnat Atlas' }));
    expect(screen.getByLabelText('Pays')).toHaveValue('Maroc');
    fireEvent.change(screen.getByLabelText('Nom du championnat'), { target: { value: 'Ligue Atlas' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Ligue Atlas' }));
    expect(screen.getByRole('heading', { name: 'Ligue Atlas' })).toBeInTheDocument();
    expect(within(screen.getByText('Clubs', { selector: 'dt' }).parentElement).getByText('0')).toBeInTheDocument();
    expect(within(screen.getByText('Matchs', { selector: 'dt' }).parentElement).getByText('0')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Retour aux championnats' }));
    fireEvent.click(screen.getByRole('link', { name: 'Modifier Premier League' }));
    fireEvent.change(screen.getByLabelText('Nom du championnat'), { target: { value: 'Premier League modifiée' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    finishRequest({
      ok: true,
      json: async () => ({
        leagues: [
          { id: '700', slug: 'eng.1', name: 'English Premier League', active: true },
          { id: '710', slug: 'fra.1', name: 'French Ligue 1', active: true },
        ],
      }),
    });

    expect(await screen.findByRole('heading', { name: 'French Ligue 1' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ligue Atlas' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Premier League modifiée' }));
    expect(within(screen.getByText('Clubs', { selector: 'dt' }).parentElement).getByText('2')).toBeInTheDocument();
    expect(within(screen.getByText('Matchs', { selector: 'dt' }).parentElement).getByText('2')).toBeInTheDocument();
  } finally {
    global.fetch = fetchBeforeTest;
  }
});

test('le changement de championnat conserve le total des clubs et actualise les deux fiches', () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const testStore = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
    auth: testSession,
  }, applyMiddleware(thunk, loggerMiddleware));
  const counter = (label, value) => {
    const item = screen.getByText(label, { selector: 'dt' }).parentElement;
    expect(within(item).getByText(value)).toBeInTheDocument();
  };

  render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={['/clubs']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  expect(screen.getByText(/Total des clubs/)).toHaveTextContent('7');
  fireEvent.click(screen.getByRole('link', { name: 'Ajouter un club' }));
  for (const [label, value] of [
    ['Nom du club', 'FC Martil'],
    ['Abréviation', 'FCM'],
    ['Pays', 'Maroc'],
    ['Ville', 'Martil'],
    ['Championnat', '3'],
  ]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }));
  expect(screen.getByText(/Total des clubs/)).toHaveTextContent('8');
  fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de FC Martil' }));
  fireEvent.click(screen.getByRole('link', { name: 'Botola Pro' }));
  counter('Clubs', '3');

  fireEvent.click(screen.getByRole('link', { name: 'Clubs', exact: true }));
  fireEvent.click(screen.getByRole('link', { name: 'Modifier FC Martil' }));
  expect(screen.getByLabelText('Ville')).toHaveValue('Martil');
  expect(screen.getByLabelText('Championnat')).toHaveValue('3');
  fireEvent.change(screen.getByLabelText('Championnat'), { target: { value: '1' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(screen.getByText(/Total des clubs/)).toHaveTextContent('8');
  fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de FC Martil' }));
  expect(screen.getByText('Aucun joueur dans ce club.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Premier League' }));
  counter('Clubs', '3');
  fireEvent.click(screen.getByRole('link', { name: 'Retour aux championnats' }));
  fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Botola Pro' }));
  counter('Clubs', '2');
});

test('la fiche club compte les matchs terminés et les victoires à domicile et à l’extérieur', () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const testStore = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
    auth: testSession,
    matchs: {
      matchs: [
        ...initialState.matchs.matchs,
        { id: 6, homeClubId: 2, awayClubId: 1, homeScore: 0, awayScore: 1, status: 'Terminé' },
        { id: 7, homeClubId: 2, awayClubId: 1, homeScore: 1, awayScore: 1, status: 'Terminé' },
        { id: 8, homeClubId: 1, awayClubId: 2, homeScore: 0, awayScore: 1, status: 'Terminé' },
      ],
    },
  }, applyMiddleware(thunk, loggerMiddleware));

  render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={['/clubs/1']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  for (const [label, value] of [['Joueurs', '2'], ['Matchs joués', '4'], ['Victoires', '2']]) {
    const item = screen.getByText(label, { selector: 'dt' }).parentElement;
    expect(within(item).getByText(value)).toBeInTheDocument();
  }
  expect(screen.getByRole('heading', { name: 'Erling Haaland' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Phil Foden' })).toBeInTheDocument();
});

test('ajoute un joueur au Wydad puis le transfère au Raja sans changer le total', () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const testStore = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
    auth: testSession,
  }, applyMiddleware(thunk, loggerMiddleware));

  render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={['/players']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  expect(screen.getByText(/Total des joueurs/)).toHaveTextContent('7');
  fireEvent.click(screen.getByRole('link', { name: 'Ajouter un joueur' }));
  for (const [label, value] of [
    ['Nom du joueur', 'Yassine Martil'],
    ['Âge', '21'],
    ['Pays d’origine', 'Maroc'],
    ['URL de la photo', 'https://example.com/yassine.jpg'],
    ['Poste', 'Milieu'],
    ['Numéro de maillot', '17'],
    ['Club', '5'],
  ]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }));
  expect(screen.getByText(/Total des joueurs/)).toHaveTextContent('8');
  expect(screen.getByRole('img', { name: 'Yassine Martil' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Yassine Martil' }));
  fireEvent.click(screen.getByRole('link', { name: 'Wydad AC' }));
  expect(screen.getByRole('heading', { name: 'Yassine Martil' })).toBeInTheDocument();
  expect(screen.getByText('Numéro de maillot : 17')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Modifier Yassine Martil' }));
  expect(screen.getByLabelText('Club')).toHaveValue('5');
  expect(screen.getByLabelText('Numéro de maillot')).toHaveValue(17);
  fireEvent.change(screen.getByLabelText('Club'), { target: { value: '6' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(screen.getByText(/Total des joueurs/)).toHaveTextContent('8');
  fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Yassine Martil' }));
  fireEvent.click(screen.getByRole('link', { name: 'Raja CA' }));
  expect(screen.getByRole('heading', { name: 'Yassine Martil' })).toBeInTheDocument();
  expect(within(screen.getByText('Joueurs', { selector: 'dt' }).parentElement).getByText('1')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Retour aux clubs' }));
  fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Wydad AC' }));
  expect(screen.queryByRole('heading', { name: 'Yassine Martil' })).not.toBeInTheDocument();
  expect(within(screen.getByText('Joueurs', { selector: 'dt' }).parentElement).getByText('1')).toBeInTheDocument();
});

test('seules les participations et les buts individuels documentés sont comptés', () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const testStore = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
    auth: testSession,
    matchs: {
      matchs: [
        ...initialState.matchs.matchs,
        { id: 6, status: 'Terminé', playerIds: [1, 1], scorers: [{ playerId: 1, goals: 2 }] },
        { id: 7, status: 'Terminé', playerIds: [1] },
        { id: 8, status: 'Terminé', scorers: [{ playerId: 1, goals: 1 }] },
        { id: 9, status: 'À venir', playerIds: [1], scorers: [{ playerId: 1, goals: 5 }] },
      ],
    },
  }, applyMiddleware(thunk, loggerMiddleware));

  render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={['/players/1']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  for (const [label, value] of [['Matchs joués', '3'], ['Buts', '3']]) {
    expect(within(screen.getByText(label, { selector: 'dt' }).parentElement).getByText(value)).toBeInTheDocument();
  }
});

test('programme Manchester City–Arsenal puis corrige son résultat et ses statistiques', () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const testStore = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
    auth: testSession,
  }, applyMiddleware(thunk, loggerMiddleware));
  const clock = jest.spyOn(Date, 'now').mockReturnValue(new Date(2026, 10, 29, 12).getTime());
  const fill = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  const counter = (label, value) => {
    expect(within(screen.getByText(label, { selector: 'dt' }).parentElement).getByText(value)).toBeInTheDocument();
  };
  const openCity = () => {
    fireEvent.click(screen.getByRole('link', { name: 'Clubs', exact: true }));
    fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Manchester City' }));
  };
  const matchCard = () => screen.getByText('2–0', { exact: false }).closest('article');

  try {
    render(
      <Provider store={testStore}>
        <MemoryRouter initialEntries={['/addMatch']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByLabelText('Club à domicile')).toBeDisabled();
    fill('Championnat', '1');
    fill('Club à domicile', '1');
    expect(within(screen.getByLabelText('Club à l’extérieur')).queryByRole('option', { name: 'Manchester City' })).not.toBeInTheDocument();
    fill('Club à l’extérieur', '2');
    fill('Championnat', '2');
    expect(screen.getByLabelText('Club à domicile')).toHaveValue('');
    expect(screen.getByLabelText('Club à l’extérieur')).toHaveValue('');
    expect(within(screen.getByLabelText('Club à domicile')).queryByRole('option', { name: 'Arsenal' })).not.toBeInTheDocument();
    fill('Championnat', '1');
    fill('Club à domicile', '1');
    fill('Club à l’extérieur', '2');
    fill('Stade', 'Etihad Stadium');
    fill('Date', '2026-12-05');
    fill('Heure', '18:30');
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(screen.getByText(/Total des matchs/)).toHaveTextContent('6');

    fireEvent.click(screen.getByRole('link', { name: 'FIFA' }));
    counter('Matchs à venir', '1');
    expect(screen.getByText('Manchester City – Arsenal · 2026-12-05 à 18:30')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Matchs', exact: true }));
    const upcomingCard = screen.getAllByRole('heading', { name: 'Manchester City – Arsenal' })
      .map(heading => heading.closest('article')).find(card => card.textContent.includes('À venir'));
    fireEvent.click(within(upcomingCard).getByRole('link', { name: 'Voir le détail' }));
    expect(screen.getByText('0 min')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Modifier', exact: true }));
    expect(screen.getByLabelText('Stade')).toHaveValue('Etihad Stadium');
    expect(screen.getByLabelText('Heure')).toHaveValue('18:30');
    fill('Statut', 'Terminé');
    fill('Durée en minutes', '90');
    fill('Score domicile', '2');
    fill('Score extérieur', '0');
    fill('Buts de Erling Haaland', '3');
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(screen.getByRole('alert')).toHaveTextContent('ne peuvent pas dépasser le score');
    fill('Buts de Erling Haaland', '2');
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    fireEvent.click(within(matchCard()).getByRole('link', { name: 'Voir le détail' }));
    expect(screen.getByText('Vainqueur : Manchester City')).toBeInTheDocument();
    expect(screen.getByText('90 min')).toBeInTheDocument();
    expect(screen.getByText('Erling Haaland · 2 buts')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'FIFA' }));
    counter('Matchs à venir', '0');
    expect(screen.getByText('Aucun match à venir.')).toBeInTheDocument();
    openCity();
    counter('Matchs joués', '2');
    counter('Victoires', '2');
    fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Erling Haaland' }));
    counter('Matchs joués', '1');
    counter('Buts', '2');

    fireEvent.click(screen.getByRole('link', { name: 'Matchs', exact: true }));
    fireEvent.click(within(matchCard()).getByRole('link', { name: 'Modifier' }));
    expect(screen.getByLabelText('Score domicile')).toHaveValue(2);
    expect(screen.getByLabelText('Buts de Erling Haaland')).toHaveValue(2);
    fill('Score domicile', '1');
    fill('Score extérieur', '1');
    fill('Buts de Erling Haaland', '1');
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(screen.getByText(/Total des matchs/)).toHaveTextContent('6');
    const correctedCard = screen.getByText('1–1', { exact: false }).closest('article');
    fireEvent.click(within(correctedCard).getByRole('link', { name: 'Voir le détail' }));
    expect(screen.getByText('Match nul')).toBeInTheDocument();
    openCity();
    counter('Matchs joués', '2');
    counter('Victoires', '1');
    fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Erling Haaland' }));
    counter('Matchs joués', '1');
    counter('Buts', '1');
  } finally {
    clock.mockRestore();
  }
});

test('inscrit un compte, vérifie les identifiants et permet de se reconnecter après déconnexion', () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const testStore = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
  }, applyMiddleware(thunk, loggerMiddleware));
  const fill = (label, value) => fireEvent.change(screen.getByLabelText(label, { exact: true }), { target: { value } });

  function CurrentPath() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    return (
      <>
        <output data-testid="pathname">{pathname}</output>
        <button type="button" onClick={() => navigate(-1)}>Retour navigateur</button>
      </>
    );
  }

  render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={['/clubs/1']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
        <CurrentPath />
      </MemoryRouter>
    </Provider>
  );

  expect(testStore.getState().auth).toEqual({ isAuthenticated: false, user: null, users: [] });
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/login$/);
  expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Si vous n’êtes pas inscrit, inscrivez-vous maintenant !!!' }));
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/register$/);
  expect(screen.queryByRole('navigation')).not.toBeInTheDocument();

  fill('Nom', 'Amrani');
  fill('Prénom', 'Nadia');
  fill('Nom utilisateur', 'nadia-test');
  fill('Email', 'nadia@example.com');
  fill('Mot de passe', 'fifa-test');
  fill('Confirmation du mot de passe', 'différent');
  fireEvent.click(screen.getByRole('button', { name: 'S’inscrire' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Les mots de passe ne correspondent pas.');
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/register$/);
  expect(testStore.getState().auth.users).toHaveLength(0);

  fill('Confirmation du mot de passe', 'fifa-test');
  fireEvent.click(screen.getByRole('button', { name: 'S’inscrire' }));
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/login$/);
  const accounts = testStore.getState().auth.users;
  expect(accounts).toHaveLength(1);
  expect(testStore.getState().auth.isAuthenticated).toBe(false);

  fill('Nom utilisateur', 'nadia-test');
  fill('Mot de passe', 'incorrect');
  fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
  expect(screen.getByRole('alert').textContent).toBe('login ou mot de passe n’est pas valide');
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/login$/);
  expect(testStore.getState().auth.user).toBeNull();

  fill('Mot de passe', 'fifa-test');
  fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/$/);
  expect(screen.getByRole('heading', { name: 'Accueil' })).toBeInTheDocument();
  expect(testStore.getState().auth).toMatchObject({ isAuthenticated: true, user: { username: 'nadia-test' } });

  fireEvent.click(screen.getByRole('link', { name: 'Clubs', exact: true }));
  fireEvent.click(screen.getByRole('link', { name: 'Voir le détail de Manchester City' }));
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/clubs\/1$/);
  fireEvent.click(screen.getByRole('link', { name: 'Déconnexion' }));
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/login$/);
  expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  expect(testStore.getState().auth).toEqual({ isAuthenticated: false, user: null, users: accounts });
  fireEvent.click(screen.getByRole('button', { name: 'Retour navigateur' }));
  expect(screen.getByTestId('pathname')).toHaveTextContent(/^\/login$/);
  expect(screen.queryByRole('heading', { name: 'Manchester City' })).not.toBeInTheDocument();

  fill('Nom utilisateur', 'nadia-test');
  fill('Mot de passe', 'fifa-test');
  fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
  expect(screen.getByRole('heading', { name: 'Accueil' })).toBeInTheDocument();
  expect(testStore.getState().auth).toMatchObject({ isAuthenticated: true, user: { username: 'nadia-test' } });
});

test('filtre et trie les quatre listes sans modifier les données du store', () => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const store = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
    auth: testSession,
  }, applyMiddleware(thunk, loggerMiddleware));
  const choose = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  const cards = () => screen.queryAllByRole('article');
  const names = () => cards().map(card => within(card).getByRole('heading', { level: 2 }).textContent);

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/clubs']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  choose('Championnat', '3');
  choose('Nombre de joueurs', '0');
  expect(names()).toEqual(['Raja CA']);
  expect(screen.getByText(/Total des clubs/)).toHaveTextContent('7');
  choose('Tri par nom', 'desc');
  expect(names()).toEqual(['Raja CA']);
  choose('Nombre de joueurs', '9');
  expect(cards()).toHaveLength(0);
  expect(screen.getByRole('status')).toHaveTextContent('Aucun club');
  fireEvent.click(screen.getByRole('button', { name: 'Effacer les filtres' }));
  expect(names()).toEqual(['Wydad AC', 'Real Madrid', 'Raja CA', 'Manchester City', 'FC Barcelona', 'Arsenal', 'AC Milan']);

  fireEvent.click(screen.getByRole('link', { name: 'Championnats', exact: true }));
  choose('Rechercher par nom', '  LIGA ');
  expect(names()).toEqual(['La Liga']);
  expect(screen.getByText(/Total des championnats/)).toHaveTextContent('4');
  choose('Rechercher par nom', '');
  choose('Tri par nom', 'desc');
  expect(names()).toEqual(['Serie A', 'Premier League', 'La Liga', 'Botola Pro']);

  fireEvent.click(screen.getByRole('link', { name: 'Joueurs', exact: true }));
  choose('Club', '1');
  expect(names()).toEqual(['Erling Haaland', 'Phil Foden']);
  choose('Tri par nom', 'desc');
  expect(names()).toEqual(['Phil Foden', 'Erling Haaland']);
  expect(screen.getByText(/Total des joueurs/)).toHaveTextContent('7');
  choose('Club', '6');
  expect(screen.getByRole('status')).toHaveTextContent('Aucun joueur');

  fireEvent.click(screen.getByRole('link', { name: 'Matchs', exact: true }));
  choose('Statut', 'Terminé');
  expect(names()).toEqual(['Real Madrid – FC Barcelona', 'Manchester City – Arsenal']);
  choose('Tri par date', 'asc');
  expect(names()).toEqual(['Manchester City – Arsenal', 'Real Madrid – FC Barcelona']);
  expect(screen.getByText(/Total des matchs/)).toHaveTextContent('5');
  expect(store.getState().clubs.clubs.map(club => club.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  expect(store.getState().players.players.map(player => player.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  expect(store.getState().leagues.leagues.map(league => league.id)).toEqual([1, 2, 3, 4]);
  expect(store.getState().matchs.matchs.map(match => match.id)).toEqual([1, 2, 3, 4, 5]);
});

test.each([
  ['/', 'home'],
  ['/login', 'morocco'],
  ['/about', 'morocco'],
  ['/register', 'stadium'],
  ...['/leagues', '/leagues/1', '/leagues/1/edit', '/addLeague'].map(path => [path, 'leagues']),
  ...['/clubs', '/clubs/1', '/clubs/1/edit', '/addclub'].map(path => [path, 'clubs']),
  ...['/players', '/players/1', '/players/1/edit', '/addplayer'].map(path => [path, 'players']),
  ...['/matchs', '/matchs/1', '/matchs/1/edit', '/addMatch'].map(path => [path, 'stadium']),
])('%s applique un seul fond de page (%s)', (path, section) => {
  const initialState = rootReducer(undefined, { type: '@@test' });
  const store = createStore(rootReducer, {
    ...initialState,
    leagues: { ...initialState.leagues, status: 'loaded' },
    auth: testSession,
  }, applyMiddleware(thunk, loggerMiddleware));

  const { container } = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  expect(container.querySelectorAll('.page-background')).toHaveLength(1);
  expect(screen.getByRole('main')).toHaveClass(`page-background--${section}`);
  expect(container.querySelector('img.section-photo')).toBeNull();
});

test.each([
  ['/login', 'Connexion'],
  ['/register', 'Inscription'],
  ['/logout', 'Connexion'],
])('%s affiche la page %s sans navigation', (path, title) => {
  const testStore = createStore(rootReducer);
  render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
  expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
});
