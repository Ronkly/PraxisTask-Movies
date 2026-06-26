import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { Movie } from '../types';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { movieApi } from '../api/movieApi';

export function MovieDetails() {
    const { user } = useAuth();
    const isAdmin = user?.role === 'Admin';
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState<boolean>(true);

    // In a real app we'd fetch the movie from API by id
    const [movie, setMovie] = useState<Movie | undefined>(undefined);
    const loadMovieToEdit = async () => {
            try {
                const data = await movieApi.getById(Number(id));
                setMovie(data);
            } catch (error) {
                console.error("Error loading movies:", error);
            } finally {
                setLoading(false);
            }
        };

    React.useEffect(() => {
        loadMovieToEdit();
    }, [id]);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    // edit form state
    const [title, setTitle] = useState(movie?.title || '');
    const [description, setDescription] = useState(movie?.description || '');
    const [releaseDate, setReleaseDate] = useState(movie?.releaseDate || '');
    const [rating, setRating] = useState(movie?.rating?.toString() || '');

    if (!movie) {
        return <div>Movie not found</div>;
    }

    const handleEdit = (e: React.FormEvent) => {
        e.preventDefault();
        const updatedMovie = {
            ...movie,
            title,
            description,
            releaseDate,
            rating: Number(rating)
        };
        setMovie(updatedMovie);
        setEditModalOpen(false);
    };

    const handleDelete = () => {
        // delete logic here
        setDeleteModalOpen(false);
        navigate('/');
    };

    return (
        <div>
            <h1>Details</h1>
            <div>
                <h4>Movie</h4>
                <hr />
                <dl style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '10px' }}>
                    <dt style={{ fontWeight: 'bold' }}>Title</dt>
                    <dd>{movie.title}</dd>

                    <dt style={{ fontWeight: 'bold' }}>Description</dt>
                    <dd>{movie.description}</dd>

                    <dt style={{ fontWeight: 'bold' }}>Release Date</dt>
                    <dd>{movie.releaseDate}</dd>

                    <dt style={{ fontWeight: 'bold' }}>Rating</dt>
                    <dd>{movie.rating}</dd>

                    <dt style={{ fontWeight: 'bold' }}>Directors</dt>
                    <dd>
                        <ul style={{ paddingLeft: '20px', margin: 0 }}>
                            {movie.directors.map(d => (
                                <li key={d.id}>{d.firstName} {d.secondName}</li>
                            ))}
                        </ul>
                    </dd>

                    <dt style={{ fontWeight: 'bold' }}>Genres</dt>
                    <dd>{movie.genres.map(g => g.name).join(', ')}</dd>
                </dl>
            </div>
            <div style={{ marginTop: '20px' }}>
                {isAdmin && (
                    <>
                        <button className="btn" onClick={() => setEditModalOpen(true)} style={{ marginRight: '10px' }}>Edit</button>
                        <button className="btn btn-danger" onClick={() => setDeleteModalOpen(true)} style={{ marginRight: '10px' }}>Delete</button>
                    </>
                )}
                <Link to="/">Back to List</Link>
            </div>

            <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Movie">
                <form onSubmit={handleEdit}>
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
                        <button type="submit" className="btn">Save</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setEditModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Movie">
                <p>Are you sure you want to delete this movie?</p>
                <dl style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '5px' }}>
                    <dt style={{ fontWeight: 'bold' }}>Title:</dt><dd>{movie.title}</dd>
                    <dt style={{ fontWeight: 'bold' }}>Description:</dt><dd>{movie.description}</dd>
                </dl>
                <div className="btn-group">
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
                    <button className="btn btn-secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</button>
                </div>
            </Modal>
        </div>
    );
}
