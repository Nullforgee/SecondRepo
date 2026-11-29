import { Outlet } from 'react-router-dom';

function PageBackground({ section, children }) {
  return (
    <main className={`page-background page-background--${section}`}>
      <div className="page">{children ?? <Outlet />}</div>
    </main>
  );
}

export default PageBackground;
