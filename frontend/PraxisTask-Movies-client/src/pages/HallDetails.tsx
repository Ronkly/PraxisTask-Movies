import { ItemDetails } from '../components/ItemDetails';
import { hallConfig } from '../types/config';
import { hallApi } from '../api/hallApi';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Screening } from '../types/dataTypes';
import type { Hall } from '../types/dataTypes';

export function HallDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [screenings, setScreenings] = useState<Screening[]>([]);

  useEffect(() => {
    const loadScreenings = async () => {
      if (!id) return;

      const hall = await hallApi.getById(Number(id));
      setScreenings(hall.screenings ?? []);
    };

    loadScreenings().catch(error => {
      console.error('Error loading hall screenings:', error);
      setScreenings([]);
    });
  }, [id]);

  return (
    <div>
      <ItemDetails<Hall> config={hallConfig} />

      <section style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <h2>Screenings</h2>
          <button type="button" className="btn" onClick={() => navigate('/screenings')}>
            Add Screening
          </button>
        </div>

        <table className="table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '12px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '8px' }}>Id</th>
              <th>Movie</th>
              <th>Start time</th>
              <th>End time</th>
              <th>Free seats</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {screenings.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '8px' }}>No screenings scheduled for this hall.</td>
              </tr>
            ) : (
              screenings.map(screening => (
                <tr key={screening.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '8px' }}>{screening.id}</td>
                  <td>{screening.movie?.title ?? `Movie #${screening.movieId}`}</td>
                  <td>{new Date(screening.startTime).toLocaleString()}</td>
                  <td>{new Date(screening.endTime).toLocaleString()}</td>
                  <td>{screening.availableSeats ?? '—'}</td>
                  <td>
                    <Link to={`/screenings/details/${screening.id}`}>Details</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}