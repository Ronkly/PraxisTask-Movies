import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomeIndex, HomePrivacy } from './pages/HomePages';
import { MovieIndex } from './pages/MovieIndex';
import { MovieDetails } from './pages/MovieDetails';
import { DirectorIndex } from './pages/DirectorIndex';
import { DirectorDetails } from './pages/DirectorDetails';
import { GenreIndex } from './pages/GenreIndex';
import { GenreDetails } from './pages/GenreDetails';
import { HallIndex } from './pages/HallIndex';
import { HallDetails } from './pages/HallDetails';
import { ScreeningIndex } from './pages/ScreeningIndex';
import { ScreeningDetails } from './pages/ScreeningDetails';
import { ReservationIndex } from './pages/ReservationIndex';
import { AdminIndex } from './pages/AdminIndex';
import { AccountLogin, AccountRegister, AccountProfile } from './pages/AccountPages';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomeIndex />} />
        <Route path="privacy" element={<HomePrivacy />} />
        
        <Route path="movies" element={<MovieIndex />} />
        <Route path="movies/details/:id" element={<MovieDetails />} />
        
        <Route path="directors" element={<DirectorIndex />} />
        <Route path="directors/details/:id" element={<DirectorDetails />} />
        
        <Route path="genres" element={<GenreIndex />} />
        <Route path="genres/details/:id" element={<GenreDetails />} />
        
        <Route path="halls" element={<HallIndex />} />
        <Route path="halls/details/:id" element={<HallDetails />} />

        <Route path="screenings" element={<ScreeningIndex />} />
        <Route path="screenings/details/:id" element={<ScreeningDetails />} />

        <Route path="account/reservations" element={<ReservationIndex />} />

        <Route path="admin" element={<AdminIndex />} />
        
        <Route path="account/login" element={<AccountLogin />} />
        <Route path="account/register" element={<AccountRegister />} />
        <Route path="account/profile" element={<AccountProfile />} />
      </Route>
    </Routes>
  )
}

export default App

