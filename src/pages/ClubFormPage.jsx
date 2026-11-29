import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { addClub, loadLeagues, updateClub } from '../Redux/ActionsCreators';

function ClubFormPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const club = useSelector(state => state.clubs.clubs.find(item => String(item.id) === id));
  const { leagues, status, error } = useSelector(state => state.leagues);

  function saveClub(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = {
      name: data.get('name').trim(),
      abbreviation: data.get('abbreviation').trim().toUpperCase(),
      country: data.get('country').trim(),
      city: data.get('city').trim(),
      logo: data.get('logo').trim(),
      leagueId: Number(data.get('leagueId')),
    };

    dispatch(club ? updateClub(club.id, fields) : addClub(fields));
    navigate('/clubs');
  }

  return (
    <>
      <h1>{id ? 'Modifier un club' : 'Ajouter un club'}</h1>
      <p><Link to="/clubs">Retour aux clubs</Link></p>
      {id && !club ? (
        <p>Club introuvable.</p>
      ) : (
        <>
          {status === 'loading' && <p role="status">Chargement des championnats…</p>}
          {error && (
            <div>
              <p role="alert">{error}</p>
              <button type="button" onClick={() => dispatch(loadLeagues())}>Réessayer</button>
            </div>
          )}
          <form key={id ?? 'new'} className="club-form club-card" onSubmit={saveClub}>
            <label>Nom du club
              <input name="name" defaultValue={club?.name ?? ''} required pattern={'.*\\S.*'} />
            </label>
            <label>Abréviation
              <input name="abbreviation" defaultValue={club?.abbreviation ?? ''} required pattern={'.*\\S.*'} />
            </label>
            <label>Pays
              <input name="country" defaultValue={club?.country ?? ''} required pattern={'.*\\S.*'} />
            </label>
            <label>Ville
              <input name="city" defaultValue={club?.city ?? ''} required pattern={'.*\\S.*'} />
            </label>
            <label>URL du logo (facultatif)
              <input name="logo" type="url" defaultValue={club?.logo ?? ''} />
            </label>
            <label>Championnat
              <select name="leagueId" defaultValue={club?.leagueId ?? ''} required>
                <option value="" disabled>Choisir un championnat</option>
                {leagues.map(league => <option key={league.id} value={league.id}>{league.name}</option>)}
              </select>
            </label>
            <button className="action-link" type="submit">{club ? 'Enregistrer' : 'Ajouter'}</button>
          </form>
        </>
      )}
    </>
  );
}

export default ClubFormPage;
