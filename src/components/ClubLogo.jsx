import { useState } from 'react';

function ClubLogo({ club }) {
  const [failedLogo, setFailedLogo] = useState(null);

  if (club.logo && failedLogo !== club.logo) {
    return (
      <img
        className="club-logo"
        src={club.logo}
        alt={`Logo de ${club.name}`}
        onError={() => setFailedLogo(club.logo)}
      />
    );
  }

  return <span className="club-logo" aria-hidden="true">{club.abbreviation}</span>;
}

export default ClubLogo;
