export interface Director {
    id: number;
    firstName: string;
    secondName: string;
}

export interface Genre {
    id: number;
    name: string;
}

export interface Movie {
    id: number;
    title: string;
    description: string;
    releaseDate: string;
    rating: number;
    directors: Director[];
    genres: Genre[];
}
