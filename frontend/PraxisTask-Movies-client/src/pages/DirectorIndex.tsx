import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Director } from '../types';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';

export const mockDirectors: Director[] = [
    { id: 1, firstName: "Frank", secondName: "Darabont" },
    { id: 2, firstName: "Christopher", secondName: "Nolan" }
];

export function DirectorIndex() {
    const { user } = useAuth();
    const isAdmin = user?.role === 'Admin';
    const [directors, setDirectors] = useState<Director[]>(mockDirectors);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    
    const [firstName, setFirstName] = useState('');
    const [secondName, setSecondName] = useState('');

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        const newDir: Director = {
            id: Date.now(),
            firstName,
            secondName
        };
        setDirectors([...directors, newDir]);
        setAddModalOpen(false);
        setFirstName(''); setSecondName('');
    };

    return (
        <div>
            <h1>Directors Index</h1>
            {isAdmin && (
                <p>
                    <button className="btn" onClick={() => setAddModalOpen(true)}>Create New</button>
                </p>
            )}
            <table className="table" style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px'}}>
                <thead>
                    <tr style={{borderBottom: '2px solid #ddd'}}>
                        <th style={{padding: '8px'}}>First Name</th>
                        <th>Second Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {directors.map(item => (
                        <tr key={item.id} style={{borderBottom: '1px solid #ddd'}}>
                            <td style={{padding: '8px'}}>{item.firstName}</td>
                            <td>{item.secondName}</td>
                            <td>
                                <Link to={`/directors/details/${item.id}`}>Details</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="Create New Director">
                <form onSubmit={handleAdd}>
                    <div className="form-group">
                        <label>First Name</label>
                        <input value={firstName} onChange={e => setFirstName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Second Name</label>
                        <input value={secondName} onChange={e => setSecondName(e.target.value)} required />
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
