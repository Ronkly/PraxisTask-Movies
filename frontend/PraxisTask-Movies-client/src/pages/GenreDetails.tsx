import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { Genre } from '../types';
import { Modal } from '../components/Modal';
import { genreApi } from '../api/genreApi';

export function GenreDetails() {
    /*const { id } = useParams();
    const navigate = useNavigate();

    const genToEdit = genreApi.getById(Number(id));

    const [genre, setGenre] = useState<Genre | undefined>(genToEdit);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const [name, setName] = useState(genre?.name || '');

    if (!genre) {
        return <div>Genre not found</div>;
    }

    const handleEdit = (e: React.FormEvent) => {
        e.preventDefault();
        setGenre({ ...genre, name });
        setEditModalOpen(false);
    };

    const handleDelete = () => {
        setDeleteModalOpen(false);
        navigate('/genres');
    };

    return (
        <div>
            <h1>Details</h1>
            <div>
                <h4>Genre</h4>
                <hr />
                <dl style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '10px' }}>
                    <dt style={{ fontWeight: 'bold' }}>Name</dt>
                    <dd>{genre.name}</dd>
                </dl>
            </div>
            <div style={{ marginTop: '20px' }}>
                <button className="btn" onClick={() => setEditModalOpen(true)} style={{ marginRight: '10px' }}>Edit</button>
                <button className="btn btn-danger" onClick={() => setDeleteModalOpen(true)} style={{ marginRight: '10px' }}>Delete</button>
                <Link to="/genres">Back to List</Link>
            </div>

            <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Genre">
                <form onSubmit={handleEdit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                    <div className="btn-group">
                        <button type="submit" className="btn">Save</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setEditModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Genre">
                <p>Are you sure you want to delete this genre?</p>
                <dl style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '5px' }}>
                    <dt style={{ fontWeight: 'bold' }}>Name:</dt><dd>{genre.name}</dd>
                </dl>
                <div className="btn-group">
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
                    <button className="btn btn-secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</button>
                </div>
            </Modal>
        </div>
    ); */
    return (
        <div> "Hello" </div>
    )
}
