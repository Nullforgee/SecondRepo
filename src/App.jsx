import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { loadLeagues } from './Redux/ActionsCreators';
import { requestProtectedPage } from './Redux/AuthActions';
import Header from './components/Header';
import PageBackground from './components/PageBackground';
import Home from './pages/Home';
import LeagueList from './pages/LeagueList';
import LeagueDetail from './pages/LeagueDetail';
import LeagueFormPage from './pages/LeagueFormPage';
import ClubList from './pages/ClubList';
import ClubDetail from './pages/ClubDetail';
import ClubFormPage from './pages/ClubFormPage';
import PlayerList from './pages/PlayerList';
import PlayerDetail from './pages/PlayerDetail';
import PlayerFormPage from './pages/PlayerFormPage';
import MatchList from './pages/MatchList';
import MatchDetail from './pages/MatchDetail';
import MatchFormPage from './pages/MatchFormPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Logout from './pages/Logout';
import './App.css';

function Layout() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const [approvedLocation, setApprovedLocation] = useState(null);

  useEffect(() => {
    if (dispatch(requestProtectedPage(location.pathname))) {
      setApprovedLocation(location);
      dispatch(loadLeagues());
    } else {
      navigate('/login', { replace: true });
    }
  }, [dispatch, isAuthenticated, location, navigate]);

  if (!isAuthenticated || approvedLocation !== location) {
    return null;
  }

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

function About() {
  return (
    <PageBackground section="morocco">
      <h1>À propos</h1>
      <p>FIFA centralise la gestion des championnats de football, des clubs, des joueurs et des matchs de la saison.</p>
    </PageBackground>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" caseSensitive element={<PageBackground section="home"><Home /></PageBackground>} />
        <Route path="/about" caseSensitive element={<About />} />
        <Route element={<PageBackground section="leagues" />}>
          <Route path="/leagues" caseSensitive element={<LeagueList />} />
          <Route path="/leagues/:id" caseSensitive element={<LeagueDetail />} />
          <Route path="/addLeague" caseSensitive element={<LeagueFormPage />} />
          <Route path="/leagues/:id/edit" caseSensitive element={<LeagueFormPage />} />
        </Route>
        <Route element={<PageBackground section="clubs" />}>
          <Route path="/clubs" caseSensitive element={<ClubList />} />
          <Route path="/clubs/:id" caseSensitive element={<ClubDetail />} />
          <Route path="/addclub" caseSensitive element={<ClubFormPage />} />
          <Route path="/clubs/:id/edit" caseSensitive element={<ClubFormPage />} />
        </Route>
        <Route element={<PageBackground section="players" />}>
          <Route path="/players" caseSensitive element={<PlayerList />} />
          <Route path="/players/:id" caseSensitive element={<PlayerDetail />} />
          <Route path="/addplayer" caseSensitive element={<PlayerFormPage />} />
          <Route path="/players/:id/edit" caseSensitive element={<PlayerFormPage />} />
        </Route>
        <Route element={<PageBackground section="stadium" />}>
          <Route path="/matchs" caseSensitive element={<MatchList />} />
          <Route path="/matchs/:id" caseSensitive element={<MatchDetail />} />
          <Route path="/addMatch" caseSensitive element={<MatchFormPage />} />
          <Route path="/matchs/:id/edit" caseSensitive element={<MatchFormPage />} />
        </Route>
      </Route>
      <Route path="/logout" caseSensitive element={<Logout />} />
      <Route path="/login" caseSensitive element={<Login />} />
      <Route path="/register" caseSensitive element={<Register />} />
    </Routes>
  );
}

export default App;
