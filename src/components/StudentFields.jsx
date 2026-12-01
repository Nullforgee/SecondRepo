import { useId } from 'react';
import { houses, years } from '../houses';

export default function StudentFields({ values, onChange, error }) {
  const errorId = useId();

  return (
    <>
      <label>
        Nom complet
        <input value={values.name} placeholder="Ex. Ginny Weasley"
          onChange={event => onChange('name', event.target.value)}
          aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      </label>
      {error && <p role="alert" className="field-error" id={errorId}>{error}</p>}
      <label>
        Maison
        <select value={values.house} onChange={event => onChange('house', event.target.value)}>
          {houses.map(house => <option key={house}>{house}</option>)}
        </select>
      </label>
      <label>
        Année d’étude
        <select value={values.year} onChange={event => onChange('year', event.target.value)}>
          {years.map(year => <option key={year} value={year}>Année {year}</option>)}
        </select>
      </label>
    </>
  );
}
