import { useDispatch, useSelector } from 'react-redux';
import { resetForm, setFormErrors, updateFormField } from '../redux/formSlice';
import { addStudent } from '../redux/studentsSlice';
import StudentFields from './StudentFields';

export default function StudentForm() {
  const form = useSelector(state => state.form);
  const dispatch = useDispatch();

  function handleSubmit(event) {
    event.preventDefault();
    const name = form.name.trim();
    if (!name) {
      dispatch(setFormErrors({ name: 'Saisissez le nom complet.' }));
      return;
    }

    dispatch(addStudent({ name, house: form.house, year: form.year }));
    dispatch(resetForm());
  }

  return (
    <section className="hogwarts-panel">
      <h2>Ajouter un élève</h2>
      <form onSubmit={handleSubmit} className="hogwarts-fields">
        <StudentFields values={form} error={form.errors.name}
          onChange={(field, value) => dispatch(updateFormField({ field, value }))} />
        <button className="primary" type="submit">Ajouter</button>
      </form>
    </section>
  );
}
