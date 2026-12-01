import { useDispatch, useSelector } from 'react-redux';
import { houses } from '../houses';
import { setHouseFilter, setSearchTerm } from '../redux/filtersSlice';

export default function HouseFilter({ sortBy, setSortBy, direction, setDirection }) {
  const { selectedHouse, searchTerm } = useSelector(state => state.filters);
  const dispatch = useDispatch();

  return (
    <section className="hogwarts-panel">
      <h2>Rechercher et filtrer</h2>
      <div className="hogwarts-fields">
        <label>
          Maison à afficher
          <select value={selectedHouse} onChange={event => dispatch(setHouseFilter(event.target.value))}>
            <option value="ALL">Toutes les maisons</option>
            {houses.map(house => <option key={house}>{house}</option>)}
          </select>
        </label>
        <label>
          Rechercher un élève
          <input type="search" value={searchTerm} placeholder="Saisir un nom"
            onChange={event => dispatch(setSearchTerm(event.target.value))} />
        </label>
        <div className="hogwarts-sort">
          <label>
            Trier par
            <select value={sortBy} onChange={event => setSortBy(event.target.value)}>
              <option value="name">Nom</option>
              <option value="points">Points</option>
            </select>
          </label>
          <label>
            Ordre
            <select value={direction} onChange={event => setDirection(event.target.value)}>
              <option value="asc">Croissant</option>
              <option value="desc">Décroissant</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}
