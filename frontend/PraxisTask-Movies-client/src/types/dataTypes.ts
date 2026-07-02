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
    durationMinutes: number;
    directors?: Director[];
    genres?: Genre[];
}

export interface Hall {
    id?: number;
    name: string;
    type: string;
    capacity: number;
    screenings?: Screening[];
}

export interface Screening {
    id?: number;
    movieId: number;
    hallId: number;
    startTime: string;
    endTime: string;
    availableSeats?: number;
    movie?: Movie;
    hall?: Hall;
}

export interface Reservation {
    id?: number;
    screeningId: number;
    userId: string;
    reservedAt: string;
    screening?: Screening;
}