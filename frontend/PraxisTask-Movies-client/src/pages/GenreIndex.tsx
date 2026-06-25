import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Genre } from '../types';
import { Modal } from '../components/Modal';

export const mockGenres: Genre[] = [
    { id: 1, name: "Drama" },
    { id: 2, name: "Action" }
];

export function GenreIndex() {
    const [genres, setGenres] = useState<Genre[]>(mockGenres);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    
    const [name, setName] = useState('');

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        const newGen: Genre = {
            id: Date.now(),
            name
        };
        setGenres([...genres, newGen]);
        setAddModalOpen(false);
        setName('');
    };

    return (
        <div>
            <h1>Genres Index</h1>
            <p>
                <button className="btn" onClick={() => setAddModalOpen(true)}>Create New</button>
            </p>
            <table className="table" style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px'}}>
                <thead>
                    <tr style={{borderBottom: '2px solid #ddd'}}>
                        <th style={{padding: '8px'}}>Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {genres.map(item => (
                        <tr key={item.id} style={{borderBottom: '1px solid #ddd'}}>
                            <td style={{padding: '8px'}}>{item.name}</td>
                            <td>
                                <Link to={`/genres/details/${item.id}`}>Details</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="Create New Genre">
                <form onSubmit={handleAdd}>
                    <div className="form-group">
                        <label>Name</label>
                        <input value={name} onChange={e => setName(e.target.value)} required />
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
