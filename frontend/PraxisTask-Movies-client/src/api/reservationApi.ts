import axios from 'axios';
import type { Reservation } from '../types/dataTypes';
import { createApi } from './itemApi';

const baseReservationApi = createApi<Reservation>('Reservation');

export const reservationApi = {
	...baseReservationApi,
	getMine: async (): Promise<Reservation[]> => {
		const response = await axios.get<Reservation[]>('http://localhost:5000/api/Reservation/mine', {
			withCredentials: true,
		});
		return response.data;
	},
};