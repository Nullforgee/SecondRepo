import { useState } from 'react';

function PlayerPhoto({ player }) {
  const [failedPhoto, setFailedPhoto] = useState(null);

  if (player.photo && player.photo !== failedPhoto) {
    return (
      <img
        className="club-logo player-photo"
        src={player.photo}
        alt={player.name}
        onError={() => setFailedPhoto(player.photo)}
      />
    );
  }

  const initials = player.name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  return <span className="club-logo player-photo" aria-hidden="true">{initials}</span>;
}

export default PlayerPhoto;
