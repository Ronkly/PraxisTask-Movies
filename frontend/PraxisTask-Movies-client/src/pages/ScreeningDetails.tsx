import { ItemDetails } from '../components/ItemDetails';
import { reservationApi } from '../api/reservationApi';
import { screeningConfig } from '../types/config';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import type { Screening } from '../types/dataTypes';

export function ScreeningDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [reserveError, setReserveError] = useState('');
  const [isReserving, setIsReserving] = useState(false);

  const handleReserve = async () => {
    if (!id) return;
    if (!user) {
      navigate('/account/login');
      return;
    }

    setReserveError('');
    setIsReserving(true);
    try {
      await reservationApi.create({ screeningId: Number(id) } as any);
      navigate('/account/reservations');
    } catch (error: any) {
      setReserveError(error.response?.data?.error || 'Reservation failed.');
    } finally {
      setIsReserving(false);
    }
  };

  return (
    <div>
      <ItemDetails<Screening> config={screeningConfig} />
      <div style={{ marginTop: '16px' }}>
        {reserveError && <p style={{ color: 'red' }}>{reserveError}</p>}
        <button type="button" className="btn" onClick={handleReserve} disabled={isReserving}>
          {isReserving ? 'Reserving...' : 'Reserve'}
        </button>
      </div>
    </div>
  );
}