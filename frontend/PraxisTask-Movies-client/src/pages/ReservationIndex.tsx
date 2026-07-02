import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { reservationApi } from '../api/reservationApi';
import type { Reservation } from '../types/dataTypes';

export function ReservationIndex() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadReservations = async () => {
      try {
        setError('');
        const data = await reservationApi.getMine();
        setReservations(data);
      } catch (loadError: any) {
        setError(loadError?.response?.data?.error || loadError?.message || 'Failed to load reservations.');
      } finally {
        setLoading(false);
      }
    };

    loadReservations();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>My Reservations</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table className="table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd' }}>
            <th style={{ padding: '8px' }}>Movie</th>
            <th>Hall</th>
            <th>Start time</th>
            <th>Reserved at</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map(reservation => (
            <tr key={reservation.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '8px' }}>{reservation.screening?.movie?.title ?? `Screening #${reservation.screeningId}`}</td>
              <td>{reservation.screening?.hall?.name ?? '—'}</td>
              <td>{reservation.screening?.startTime ? new Date(reservation.screening.startTime).toLocaleString() : '—'}</td>
              <td>{new Date(reservation.reservedAt).toLocaleString()}</td>
              <td>{reservation.screening?.id ? <Link to={`/screenings/details/${reservation.screening.id}`}>Details</Link> : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {reservations.length === 0 && !error && <p>You do not have any reservations yet.</p>}
    </div>
  );
}
