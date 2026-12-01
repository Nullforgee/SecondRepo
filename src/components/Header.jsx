export default function Header({ dark, onToggle }) {
  return (
    <header className="hogwarts-header">
      <div>
        <h1>Hogwarts Academy</h1>
        <p>Gestion des élèves et des points des maisons</p>
      </div>
      <button type="button" onClick={onToggle}>
        {dark ? '☀ Thème clair' : '☾ Thème sombre'}
      </button>
    </header>
  );
}
