import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { movieApi } from '../api/movieApi';
import { hallApi } from '../api/hallApi';
import { screeningApi } from '../api/screeningApi';
import type { Hall, Movie } from '../types/dataTypes';

interface AvailableScreening {
  id?: number;
  movieTitle: string;
  startTime: string;
  endTime: string;
  hallId: number;
  hallName: string;
  availableSeats: number;
}

interface ScreeningCreateForm {
  movieId: string;
  hallId: string;
  startTime: string;
}

export function ScreeningIndex() {
  const { user } = useAuth();
  const [screenings, setScreenings] = useState<AvailableScreening[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [halls, setHalls] = useState<Hall[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState<ScreeningCreateForm>({
    movieId: '',
    hallId: '',
    startTime: ''
  });
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(true);

  const selectedMovie = movies.find(movie => String(movie.id) === formData.movieId);

  const computedEndTime = (() => {
    if (!formData.startTime || !selectedMovie?.durationMinutes) return '';

    const start = new Date(formData.startTime);
    const end = new Date(start);
    end.setMinutes(end.getMinutes() + selectedMovie.durationMinutes + 10);

    const pad = (value: number) => String(value).padStart(2, '0');
    return `${end.getFullYear()}-${pad(end.getMonth() + 1)}-${pad(end.getDate())}T${pad(end.getHours())}:${pad(end.getMinutes())}`;
  })();

  useEffect(() => {
    const load = async () => {
      const [screeningData, movieData, hallData] = await Promise.all([
        screeningApi.getAll(),
        movieApi.getAll(),
        hallApi.getAll()
      ]);

      setScreenings(screeningData as unknown as AvailableScreening[]);
      setMovies(movieData);
      setHalls(hallData);
      setLoading(false);
    };

    load().catch(error => {
      console.error('Error loading screenings:', error);
      setScreenings([]);
      setMovies([]);
      setHalls([]);
      setLoading(false);
    });
  }, []);

  const canCreate = user?.role === 'Admin' || user?.role === 'Employee';

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    try {
      await screeningApi.create({
        movieId: Number(formData.movieId),
        hallId: Number(formData.hallId),
        startTime: formData.startTime,
        endTime: computedEndTime,
      } as any);

      const freshScreenings = await screeningApi.getAll();
      setScreenings(freshScreenings as unknown as AvailableScreening[]);
      setIsAddModalOpen(false);
      setFormData({ movieId: '', hallId: '', startTime: '' });
    } catch (error: any) {
      setSubmitError(error.response?.data?.error || 'Failed to create screening.');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <h1>Available Screenings</h1>
        {canCreate && (
          <button type="button" className="btn" onClick={() => setIsAddModalOpen(true)}>
            Add Screening
          </button>
        )}
      </div>
      <table className="table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd' }}>
            <th style={{ padding: '8px' }}>Movie</th>
            <th>Start time</th>
            <th>End time</th>
            <th>Hall</th>
            <th>Free seats</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {screenings.map(screening => (
            <tr key={screening.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '8px' }}>{screening.movieTitle}</td>
              <td>{new Date(screening.startTime).toLocaleString()}</td>
              <td>{new Date(screening.endTime).toLocaleString()}</td>
              <td>{screening.hallName}</td>
              <td>{screening.availableSeats}</td>
              <td>
                <Link to={`/screenings/details/${screening.id}`}>Details</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {canCreate && (
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Screening">
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label>Movie</label>
              <select
                value={formData.movieId}
                onChange={e => setFormData(prev => ({ ...prev, movieId: e.target.value }))}
                required
              >
                <option value="">Select a movie</option>
                {movies.map(movie => (
                  <option key={movie.id} value={movie.id}>{movie.title} ({movie.durationMinutes} min)</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Hall</label>
              <select
                value={formData.hallId}
                onChange={e => setFormData(prev => ({ ...prev, hallId: e.target.value }))}
                required
              >
                <option value="">Select a hall</option>
                {halls.map(hall => (
                  <option key={hall.id} value={hall.id}>{hall.name} ({hall.type}, {hall.capacity})</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Start time</label>
              <input
                type="datetime-local"
                value={formData.startTime}
                onChange={e => setFormData(prev => ({ ...prev, startTime: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label>End time</label>
              <input
                type="datetime-local"
                value={computedEndTime}
                readOnly
              />
              <small style={{ display: 'block', marginTop: '6px', color: '#666' }}>
                End time is calculated automatically from the selected movie duration plus 10 minutes for ads.
              </small>
            </div>

            {submitError && <p style={{ color: 'red' }}>{submitError}</p>}

            <div className="btn-group">
              <button type="submit" className="btn">Create</button>
              <button type="button" className="btn btn-secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}