export const referenceLeagues = [
  { id: 1, name: 'Premier League', country: 'Angleterre', season: '2026-27 English Premier League', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'active' },
  { id: 2, name: 'La Liga', country: 'Espagne', season: '2026-27 Spanish LALIGA', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'active' },
  { id: 3, name: 'Botola Pro', country: 'Maroc', season: '2026-27 Botola', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'active' },
  { id: 4, name: 'Serie A', country: 'Italie', season: '2026-27 Italian Serie a', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'suspendu' },
];

export const clubs = [
  { id: 1, name: 'Manchester City', abbreviation: 'MCI', country: 'Angleterre', city: 'Manchester', leagueId: 1 },
  { id: 2, name: 'Arsenal', abbreviation: 'ARS', country: 'Angleterre', city: 'Londres', leagueId: 1 },
  { id: 3, name: 'Real Madrid', abbreviation: 'RMA', country: 'Espagne', city: 'Madrid', leagueId: 2 },
  { id: 4, name: 'FC Barcelona', abbreviation: 'FCB', country: 'Espagne', city: 'Barcelone', leagueId: 2 },
  { id: 5, name: 'Wydad AC', abbreviation: 'WAC', country: 'Maroc', city: 'Casablanca', leagueId: 3 },
  { id: 6, name: 'Raja CA', abbreviation: 'RCA', country: 'Maroc', city: 'Casablanca', leagueId: 3 },
  { id: 7, name: 'AC Milan', abbreviation: 'ACM', country: 'Italie', city: 'Milan', leagueId: 4 },
];

export const players = [
  { id: 1, name: 'Erling Haaland', position: 'Attaquant', clubId: 1, age: 25 },
  { id: 2, name: 'Phil Foden', position: 'Milieu', clubId: 1, age: 25 },
  { id: 3, name: 'Bukayo Saka', position: 'Attaquant', clubId: 2, age: 24 },
  { id: 4, name: 'Jude Bellingham', position: 'Milieu', clubId: 3, age: 22 },
  { id: 5, name: 'Lamine Yamal', position: 'Attaquant', clubId: 4, age: 18 },
  { id: 6, name: 'Yahia Attiyat Allah', position: 'Défenseur', clubId: 5, age: 31 },
  { id: 7, name: 'Rafael Leão', position: 'Attaquant', clubId: 7, age: 26 },
];

export const matchs = [
  { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: '2026-01-10', homeScore: 2, awayScore: 1, status: 'Terminé' },
  { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: '2026-01-15', homeScore: 2, awayScore: 2, status: 'Terminé' },
  { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: '2026-11-22', homeScore: null, awayScore: null, status: 'À venir' },
  { id: 4, leagueId: 2, homeClubId: 4, awayClubId: 3, date: '2026-11-25', homeScore: null, awayScore: null, status: 'À venir' },
  { id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1, date: '2026-11-28', homeScore: null, awayScore: null, status: 'À venir' },
];
