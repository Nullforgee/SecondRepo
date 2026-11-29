import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { addPlayer, updatePlayer } from '../Redux/ActionsCreators';

function PlayerFormPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const player = useSelector(state => state.players.players.find(item => String(item.id) === id));
  const clubs = useSelector(state => state.clubs.clubs);

  function savePlayer(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const number = data.get('number');
    const fields = {
      name: data.get('name').trim(),
      age: Number(data.get('age')),
      country: data.get('country').trim(),
      photo: data.get('photo').trim(),
      position: data.get('position').trim(),
      number: number === '' ? null : Number(number),
      clubId: Number(data.get('clubId')),
    };

    dispatch(player ? updatePlayer(player.id, fields) : addPlayer(fields));
    navigate('/players');
  }

  return (
    <>
      <h1>{id ? 'Modifier un joueur' : 'Ajouter un joueur'}</h1>
      <p><Link to="/players">Retour aux joueurs</Link></p>
      {id && !player ? (
        <p>Joueur introuvable.</p>
      ) : (
        <form key={id ?? 'new'} className="club-form club-card" onSubmit={savePlayer}>
          <label>Nom du joueur
            <input name="name" defaultValue={player?.name ?? ''} required pattern={'.*\\S.*'} />
          </label>
          <label>Âge
            <input name="age" type="number" min="1" step="1" defaultValue={player?.age ?? ''} required />
          </label>
          <label>Pays d’origine
            <input name="country" defaultValue={player?.country ?? ''} />
          </label>
          <label>URL de la photo
            <input name="photo" type="url" defaultValue={player?.photo ?? ''} />
          </label>
          <label>Poste
            <input name="position" defaultValue={player?.position ?? ''} required pattern={'.*\\S.*'} />
          </label>
          <label>Numéro de maillot
            <input name="number" type="number" min="0" step="1" defaultValue={player?.number ?? ''} />
          </label>
          <label>Club
            <select name="clubId" defaultValue={player?.clubId ?? ''} required>
              <option value="" disabled>Choisir un club</option>
              {clubs.map(club => <option key={club.id} value={club.id}>{club.name}</option>)}
            </select>
          </label>
          <button className="action-link" type="submit">{player ? 'Enregistrer' : 'Ajouter'}</button>
        </form>
      )}
    </>
  );
}

export default PlayerFormPage;
