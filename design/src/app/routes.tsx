import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import GameList from './pages/GameList';
import GameDetail from './pages/GameDetail';
import Community from './pages/Community';
import Ranking from './pages/Ranking';
import Profile from './pages/Profile';
import Search from './pages/Search';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'search', element: <Search /> },
      { path: 'games', element: <GameList /> },
      { path: 'game/:id', element: <GameDetail /> },
      { path: 'community', element: <Community /> },
      { path: 'ranking', element: <Ranking /> },
      { path: 'profile', element: <Profile /> },
    ],
  },
]);
