import { useSelector } from 'react-redux';
import StudentCard from './StudentCard';

export default function StudentList({ sortBy, direction }) {
  const students = useSelector(state => state.students);
  const { selectedHouse, searchTerm } = useSelector(state => state.filters);
  const search = searchTerm.trim().toLocaleLowerCase('fr');

  const matches = students.filter(student =>
    (selectedHouse === 'ALL' || student.house === selectedHouse) &&
    student.name.toLocaleLowerCase('fr').includes(search)
  );

  matches.sort((a, b) => {
    const comparison = sortBy === 'points'
      ? a.points - b.points
      : a.name.localeCompare(b.name, 'fr');
    return direction === 'asc' ? comparison : -comparison;
  });

  return (
    <section className="hogwarts-panel">
      <h2>Liste des élèves <span className="student-count">{matches.length}</span></h2>
      {matches.length ? (
        <div className="student-grid">
          {matches.map(student => <StudentCard key={student.id} student={student} />)}
        </div>
      ) : <p>Aucun élève ne correspond à la recherche.</p>}
    </section>
  );
}
