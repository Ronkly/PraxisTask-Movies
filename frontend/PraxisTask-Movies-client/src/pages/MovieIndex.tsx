import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Movie } from '../types';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';

export const mockMovies: Movie[] = [
    {
        id: 1,
        title: "The Shawshank Redemption",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        releaseDate: "1994-09-22",
        rating: 9.3,
        directors: [{ id: 1, firstName: "Frank", secondName: "Darabont" }],
        genres: [{ id: 1, name: "Drama" }]
    }
];

export function MovieIndex() {
    const { user } = useAuth();
    const isAdmin = user?.role === 'Admin';
    const [movies, setMovies] = useState<Movie[]>(mockMovies);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    
    // form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [releaseDate, setReleaseDate] = useState('');
    const [rating, setRating] = useState('');

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        const newMovie: Movie = {
            id: Date.now(),
            title,
            description,
            releaseDate,
            rating: Number(rating),
            directors: [],
            genres: []
        };
        setMovies([...movies, newMovie]);
        setAddModalOpen(false);
        // reset form
        setTitle(''); setDescription(''); setReleaseDate(''); setRating('');
    };

    return (
        <div>
            <h1>Movies Index</h1>
            {isAdmin && (
                <p>
                    <button className="btn" onClick={() => setAddModalOpen(true)}>Create New</button>
                </p>
            )}
            <table className="table" style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px'}}>
                <thead>
                    <tr style={{borderBottom: '2px solid #ddd'}}>
                        <th style={{padding: '8px'}}>Title</th>
                        <th>Description</th>
                        <th>Release Date</th>
                        <th>Rating</th>
                        <th>Directors</th>
                        <th>Genres</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {movies.map(item => (
                        <tr key={item.id} style={{borderBottom: '1px solid #ddd'}}>
                            <td style={{padding: '8px'}}>{item.title}</td>
                            <td>{item.description}</td>
                            <td>{item.releaseDate}</td>
                            <td>{item.rating}</td>
                            <td>
                                <ul style={{paddingLeft: '20px', margin: 0}}>
                                    {item.directors.map(d => (
                                        <li key={d.id}>{d.firstName} {d.secondName}</li>
                                    ))}
                                </ul>
                            </td>
                            <td>
                                {item.genres.map(g => g.name).join(', ')}
                            </td>
                            <td>
                                <Link to={`/movies/details/${item.id}`}>Details</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="Create New Movie">
                <form onSubmit={handleAdd}>
                    <div className="form-group">
                        <label>Title</label>
                        <input value={title} onChange={e => setTitle(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea value={description} onChange={e => setDescription(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Release Date</label>
                        <input type="date" value={releaseDate} onChange={e => setReleaseDate(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Rating</label>
                        <input type="number" step="0.1" value={rating} onChange={e => setRating(e.target.value)} required />
                    </div>
                    <div className="btn-group">
                        <button type="submit" className="btn">Create</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setAddModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
