import { useEffect, useState } from 'react';
import { ItemDetails } from '../components/ItemDetails';
import { movieConfig } from '../types/config';
import type { Director, Genre, Movie } from '../types/dataTypes';
import { directorApi } from '../api/directorApi';
import { genreApi } from '../api/genreApi';

export function MovieDetails() {
    const [directors, setDirectors] = useState<Director[]>([]);
    const [genres, setGenres] = useState<Genre[]>([]);

    useEffect(() => {
        directorApi.getAll().then(setDirectors).catch(error => {
            console.error("Error loading directors:", error);
        });
        genreApi.getAll().then(setGenres).catch(error => {
            console.error("Error loading genres:", error);
        });
    }, []);

    return <ItemDetails<Movie> config={movieConfig} fieldsContext={{ directors, genres }} />;
}