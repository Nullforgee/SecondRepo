import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { addLeague, updateLeague } from '../Redux/ActionsCreators';

function LeagueFormPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { leagues, status } = useSelector(state => state.leagues);
  const league = leagues.find(item => String(item.id) === id);
  const title = id ? 'Modifier un championnat' : 'Ajouter un championnat';

  function saveLeague(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = {
      name: data.get('name').trim(),
      country: data.get('country').trim(),
      season: data.get('season').trim(),
      year: Number(data.get('year')),
    };

    dispatch(league ? updateLeague(league.id, fields) : addLeague(fields));
    navigate('/leagues');
  }

  return (
    <>
      <h1>{title}</h1>
      <p><Link to="/leagues">Retour aux championnats</Link></p>
      {id && !league ? (
        <p>{status === 'idle' || status === 'loading' ? 'Chargement des championnats…' : 'Championnat introuvable.'}</p>
      ) : (
        <form key={id ?? 'new'} className="league-form league-card" onSubmit={saveLeague}>
          <label>Nom du championnat
            <input name="name" defaultValue={league?.name ?? ''} required pattern={'.*\\S.*'} />
          </label>
          <label>Pays
            <input name="country" defaultValue={league?.country ?? ''} required pattern={'.*\\S.*'} />
          </label>
          <label>Nom de la saison
            <input name="season" defaultValue={league?.season ?? ''} required pattern={'.*\\S.*'} />
          </label>
          <label>Année
            <input name="year" type="number" min="1" step="1" defaultValue={league?.year ?? ''} required />
          </label>
          <button className="action-link" type="submit">{league ? 'Enregistrer' : 'Ajouter'}</button>
        </form>
      )}
    </>
  );
}

export default LeagueFormPage;
