import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { awardPoints, deleteStudent, removePoints, updateStudent } from '../redux/studentsSlice';
import StudentFields from './StudentFields';

export default function StudentCard({ student }) {
  const dispatch = useDispatch();
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');
  const { id, name, house, year, points } = student;

  function saveStudent(event) {
    event.preventDefault();
    const trimmedName = draft.name.trim();
    if (!trimmedName) {
      setError('Saisissez le nom complet.');
      return;
    }
    dispatch(updateStudent({ ...draft, id, name: trimmedName }));
    setDraft(null);
  }

  return (
    <article className="hogwarts-card" data-house={house} aria-label={name}>
      <h3>{name}</h3>
      <span className="house-badge">{house}</span>
      <p>Année {year}</p>
      <strong className="student-points">{points} pts</strong>
      {draft ? (
        <form className="hogwarts-fields" onSubmit={saveStudent}>
          <StudentFields values={draft} error={error} onChange={(field, value) => {
            setDraft({ ...draft, [field]: value });
            if (field === 'name') setError('');
          }} />
          <div className="card-actions">
            <button className="primary" type="submit">Enregistrer</button>
            <button type="button" onClick={() => { setDraft(null); setError(''); }}>Annuler</button>
          </div>
        </form>
      ) : (
        <div className="card-actions">
          <button type="button" className="award" onClick={() => dispatch(awardPoints(id))}>+10 pts</button>
          <button type="button" className="deduct" onClick={() => dispatch(removePoints(id))}>-10 pts</button>
          <button type="button" onClick={() => setDraft({ name, house, year })}>Modifier</button>
          <button type="button" onClick={() => dispatch(deleteStudent(id))}>Supprimer</button>
        </div>
      )}
    </article>
  );
}
