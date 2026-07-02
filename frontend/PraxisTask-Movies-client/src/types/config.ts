import type { Director, Genre, Movie, Hall, Screening, Reservation } from './dataTypes';
import { genreApi } from '../api/genreApi';
import { directorApi } from '../api/directorApi';
import { movieApi } from '../api/movieApi';
import { hallApi } from '../api/hallApi';
import { screeningApi } from '../api/screeningApi';
import { reservationApi } from '../api/reservationApi';

export interface CrudApi<T> {
  create: (data: T) => Promise<any>;
  getAll: () => Promise<T[]>;
  getById: (id: number) => Promise<T>;
  update: (id: number, data: T) => Promise<any>;
  delete: (id: number) => Promise<any>;
}

export interface FieldConfig<T> {
  name: keyof T & string;
  label: string;
  type: 'text' | 'number' | 'date' | 'multiselect' | 'select';
  required?: boolean;
  options?: { value: any; label: string }[];
}

export interface EntityConfig<T> {
  api: CrudApi<T>;
  fields: FieldConfig<T>[];
  routePrefix: string;
  movieApi?: typeof movieApi;
}

export function mapFormData<T>(
  formData: Record<string, any>,
  fields: FieldConfig<T>[],
): T {
  const result = { id: formData.id } as any;

  fields.forEach(field => {
    const value = formData[field.name];

    if (field.type === 'number') {
      result[field.name] = value !== undefined && value !== '' ? Number(value) : null;
    } else if (field.type === 'multiselect') {
      result[field.name] = Array.isArray(value) ? value.map(Number) : [];
    } else {
      result[field.name] = value !== undefined && value !== '' ? value : null;
    }
  });

  return result as T;
}

export const directorConfig: EntityConfig<Director> = {
  api: directorApi as unknown as CrudApi<Director>,
  fields: [
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'secondName', label: 'Second Name', type: 'text', required: true },
    { name: 'middleName', label: 'Middle Name', type: 'text' },
    { name: 'biography', label: 'Biography', type: 'text' },
    { name: 'birthDate', label: 'Birthday', type: 'date' },
  ],
  routePrefix: 'directors'
};

export const movieConfig: EntityConfig<Movie> = {
  api: movieApi as unknown as CrudApi<Movie>,
  movieApi: movieApi,
  fields: [
    { name: 'title', label: 'Title', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'text' },
    { name: 'releaseDate', label: 'Release Date', type: 'date' },
    { name: 'rating', label: 'Rating', type: 'number' },
    { name: 'durationMinutes', label: 'Duration (minutes)', type: 'number', required: true },
    { name: 'directors', label: 'Directors', type: 'multiselect' },
    { name: 'genres', label: 'Genres', type: 'multiselect' }
  ],
  routePrefix: 'movies'
};

export const genreConfig: EntityConfig<Genre> = {
  api: genreApi as unknown as CrudApi<Genre>,
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'text' },
  ],
  routePrefix: 'genres'
};

export const hallConfig: EntityConfig<Hall> = {
  api: hallApi as unknown as CrudApi<Hall>,
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    {
      name: 'type',
      label: 'Type',
      type: 'select',
      required: true,
      options: [
        { value: 'Standard', label: 'Standard' },
        { value: '3D', label: '3D' },
        { value: 'IMAX', label: 'IMAX' }
      ]
    },
    { name: 'capacity', label: 'Capacity', type: 'number', required: true }
  ],
  routePrefix: 'halls'
};
export const screeningConfig: EntityConfig<Screening> = {
  api: screeningApi as unknown as CrudApi<Screening>,
  fields: [
    { name: 'movieId', label: 'Movie', type: 'number', required: true },
    { name: 'hallId', label: 'Hall', type: 'number', required: true },
    { name: 'startTime', label: 'Start Time', type: 'date', required: true },
    { name: 'endTime', label: 'End Time', type: 'date', required: true },
  ],
  routePrefix: 'screenings'
}
export const reservationConfig: EntityConfig<Reservation> = {
  api: reservationApi as unknown as CrudApi<Reservation>,
  fields: [
    { name: 'screeningId', label: 'Screening', type: 'number', required: true },
  ],
  routePrefix: 'reservations'
}