import { useState } from 'react';
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import HouseFilter from './components/HouseFilter';
import StudentList from './components/StudentList';
import HogwartsStatistics from './components/HogwartsStatistics';
import './App.css';

export default function HogwartsApp() {
  const [dark, setDark] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [direction, setDirection] = useState('asc');

  return (
    <main className="hogwarts" data-theme={dark ? 'dark' : 'light'} lang="fr">
      <div className="hogwarts-shell">
        <Header dark={dark} onToggle={() => setDark(!dark)} />
        <div className="hogwarts-layout">
          <StudentForm />
          <div className="hogwarts-center">
            <HouseFilter sortBy={sortBy} setSortBy={setSortBy}
              direction={direction} setDirection={setDirection} />
            <StudentList sortBy={sortBy} direction={direction} />
          </div>
          <HogwartsStatistics />
        </div>
      </div>
    </main>
  );
}
