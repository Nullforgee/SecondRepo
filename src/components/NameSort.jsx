function NameSort({ order, onChange }) {
  return (
    <label>Tri par nom
      <select value={order} onChange={event => onChange(event.target.value)}>
        <option value="asc">A–Z</option>
        <option value="desc">Z–A</option>
      </select>
    </label>
  );
}

export default NameSort;
