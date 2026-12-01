import { useSelector } from 'react-redux';
import { houses } from '../houses';

export default function HogwartsStatistics() {
  const students = useSelector(state => state.students);
  const totalPoints = students.reduce((total, student) => total + student.points, 0);
  const leader = students.reduce((best, student) =>
    !best || student.points > best.points ? student : best, null);

  const rankings = houses.map(house => {
    const members = students.filter(student => student.house === house);
    return {
      house,
      count: members.length,
      points: members.reduce((total, student) => total + student.points, 0),
    };
  }).sort((a, b) => b.points - a.points);

  return (
    <section className="hogwarts-panel hogwarts-stats" aria-labelledby="hogwarts-stats-heading">
      <h2 id="hogwarts-stats-heading">Tableau de bord</h2>
      <dl>
        <div><dt>Élèves inscrits</dt><dd>{students.length}</dd></div>
        <div><dt>Points cumulés</dt><dd>{totalPoints}</dd></div>
        <div><dt>Élève en tête</dt><dd>{leader ? `${leader.name} (${leader.points})` : 'Aucun élève'}</dd></div>
      </dl>
      <h3>Élèves par maison</h3>
      <dl>
        {houses.map(house => (
          <div key={house}><dt>{house}</dt><dd>{rankings.find(row => row.house === house).count}</dd></div>
        ))}
      </dl>
      <h3>Classement des maisons</h3>
      <ol className="house-rankings">
        {rankings.map(({ house, points }) => (
          <li key={house} data-house={house}>
            <div><span>{house}</span><strong>{points} pts</strong></div>
            <progress value={points} max={rankings[0].points || 1} aria-label={`Points de la maison ${house}`} />
          </li>
        ))}
      </ol>
    </section>
  );
}
