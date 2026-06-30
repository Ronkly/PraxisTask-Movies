import type { Director, Genre, Movie } from './dataTypes';
import { genreApi } from '../api/genreApi';
import { directorApi } from '../api/directorApi';
import { movieApi } from '../api/movieApi';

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
  type: 'text' | 'number' | 'date' | 'multiselect';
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
    fieldsContext?: Record<string, any[]>
): T {
    const result = { id: formData.id } as any;
    
    fields.forEach(field => {
        const value = formData[field.name];
        
        if (field.type === 'number') {
            result[field.name] = value ? Number(value) : null;
        } else if (field.type === 'multiselect') {
            if (Array.isArray(value)) {
                if (fieldsContext && fieldsContext[field.name]) {
                    result[field.name] = value.map((id: number) => {
                        const fullObject = fieldsContext[field.name].find(item => item.id === id);
                        return fullObject ? { ...fullObject } : { id };
                    });
                } else {
                    result[field.name] = value.map((id: number) => ({ id }));
                }
            } else {
                result[field.name] = [];
            }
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