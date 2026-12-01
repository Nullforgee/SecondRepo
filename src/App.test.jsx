import { fireEvent, render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import HogwartsApp from './App';
import { createHogwartsStore } from './redux/store';
import { deleteStudent } from './redux/studentsSlice';

function renderAcademy(store = createHogwartsStore()) {
  render(<Provider store={store}><HogwartsApp /></Provider>);
}

const button = (name, scope = screen) => fireEvent.click(scope.getByRole('button', { name }));
const change = (label, value, scope = screen) =>
  fireEvent.change(scope.getByLabelText(label), { target: { value } });
const student = name => within(screen.getByRole('article', { name }));
const stats = () => within(screen.getByRole('region', { name: 'Tableau de bord' }));

test('starts with eight students, 735 points, and Harry Potter in the lead', () => {
  renderAcademy();
  expect(screen.getAllByRole('article')).toHaveLength(8);
  expect(stats().getByText('735')).toBeInTheDocument();
  expect(stats().getByText('Harry Potter (150)')).toBeInTheDocument();
  expect(stats().getAllByRole('listitem').map(row => row.textContent)).toEqual([
    'Gryffondor345 pts', 'Serpentard155 pts', 'Serdaigle145 pts', 'Poufsouffle90 pts',
  ]);
});

test('validates, adds, edits, adjusts points, and deletes students', () => {
  renderAcademy();
  change('Nom complet', '   ');
  button('Ajouter');
  expect(screen.getByRole('alert')).toHaveTextContent('Saisissez le nom complet.');

  change('Nom complet', '  Ginny Weasley  ');
  change('Année d’étude', '4');
  button('Ajouter');
  expect(screen.getByLabelText('Nom complet')).toHaveValue('');
  expect(screen.getByLabelText('Année d’étude')).toHaveValue('1');
  expect(screen.getAllByRole('article')).toHaveLength(9);
  expect(stats().getByText('9')).toBeInTheDocument();
  const ginny = student('Ginny Weasley');
  expect(ginny.getByText('0 pts')).toBeInTheDocument();
  button('-10 pts', ginny);
  expect(ginny.getByText('0 pts')).toBeInTheDocument();
  button('+10 pts', ginny);
  expect(ginny.getByText('10 pts')).toBeInTheDocument();
  button('+10 pts', ginny);
  button('-10 pts', ginny);
  expect(ginny.getByText('10 pts')).toBeInTheDocument();
  expect(stats().getByText('745')).toBeInTheDocument();

  button('Modifier', ginny);
  change('Nom complet', 'Ginevra Weasley', ginny);
  change('Maison', 'Serdaigle', ginny);
  change('Année d’étude', '5', ginny);
  button('Enregistrer', ginny);
  const edited = student('Ginevra Weasley');
  expect(edited.getByText('Serdaigle')).toBeInTheDocument();
  expect(edited.getByText('Année 5')).toBeInTheDocument();
  expect(edited.getByText('10 pts')).toBeInTheDocument();
  expect(stats().getByRole('progressbar', { name: 'Points de la maison Serdaigle' })).toHaveAttribute('value', '155');
  button('Supprimer', edited);
  expect(screen.getAllByRole('article')).toHaveLength(8);
  expect(stats().getByText('735')).toBeInTheDocument();
});

test('combines house filtering and case-insensitive search while statistics stay global', () => {
  renderAcademy();
  change('Maison à afficher', 'Gryffondor');
  expect(screen.getAllByRole('article')).toHaveLength(3);
  change('Rechercher un élève', 'HARRY');
  expect(screen.getAllByRole('article')).toHaveLength(1);
  expect(screen.getByRole('article', { name: 'Harry Potter' })).toBeInTheDocument();
  change('Maison à afficher', 'Serdaigle');
  expect(screen.getByText('Aucun élève ne correspond à la recherche.')).toBeInTheDocument();
  expect(stats().getByText('735')).toBeInTheDocument();
});

test('sorts by name and points and switches between both themes', () => {
  renderAcademy();
  const names = () => screen.getAllByRole('article').map(card => card.getAttribute('aria-label'));
  expect(names()[0]).toBe('Cedric Diggory');
  change('Ordre', 'desc');
  expect(names()[0]).toBe('Pansy Parkinson');
  change('Trier par', 'points');
  expect(names()[0]).toBe('Harry Potter');
  change('Ordre', 'asc');
  expect(names()[0]).toBe('Pansy Parkinson');
  button(/Thème sombre/);
  expect(screen.getByRole('main')).toHaveAttribute('data-theme', 'dark');
  button(/Thème clair/);
  expect(screen.getByRole('main')).toHaveAttribute('data-theme', 'light');
});

test('shows empty statistics when the roster is empty', () => {
  const store = createHogwartsStore();
  store.getState().students.forEach(({ id }) => store.dispatch(deleteStudent(id)));
  renderAcademy(store);
  expect(screen.queryAllByRole('article')).toHaveLength(0);
  expect(stats().getByText('Aucun élève')).toBeInTheDocument();
  expect(stats().getAllByRole('progressbar')).toHaveLength(4);
  stats().getAllByRole('progressbar').forEach(bar => {
    expect(bar).toHaveAttribute('value', '0');
    expect(bar).toHaveAttribute('max', '1');
  });
});
