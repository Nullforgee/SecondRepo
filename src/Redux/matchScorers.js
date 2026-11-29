export function scorersForClub(match, clubId, players) {
  return (match.scorers ?? []).filter(scorer => {
    const scorerClubId = scorer.clubId ?? players.find(player => player.id === scorer.playerId)?.clubId;
    return scorerClubId === clubId;
  });
}
