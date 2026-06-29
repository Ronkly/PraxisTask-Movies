export interface Director {
    id?: number;
    firstName: string;
    middleName?: string;
    secondName: string;
    biography?: string;
    birthDate?: string;
    movies?: Movie[];
}

export interface Genre {
    id?: number;
    name: string;
    description?: string;
    movies?: Movie[];
}

export interface Movie {
    id?: number;
    title: string;
    description?: string;
    releaseDate?: string;
    rating?: number;
    directors?: Director[];
    genres?: Genre[];
}