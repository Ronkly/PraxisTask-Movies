import { useEffect, useState } from 'react';
import { ItemIndex } from '../components/ItemIndex';
import type { Director, Genre, Movie } from '../types/dataTypes';
import { movieConfig } from '../types/config';
import { directorApi } from '../api/directorApi';
import { genreApi } from '../api/genreApi';

export function MovieIndex() {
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

    return (<ItemIndex<Movie> config={movieConfig} fieldsContext={{ directors, genres }} />);
}