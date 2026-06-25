import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { Director } from '../types';
import { mockDirectors } from './DirectorIndex';
import { Modal } from '../components/Modal';

export function DirectorDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const dirToEdit = mockDirectors.find(d => d.id === Number(id));

    const [director, setDirector] = useState<Director | undefined>(dirToEdit);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const [firstName, setFirstName] = useState(director?.firstName || '');
    const [secondName, setSecondName] = useState(director?.secondName || '');

    if (!director) {
        return <div>Director not found</div>;
    }

    const handleEdit = (e: React.FormEvent) => {
        e.preventDefault();
        setDirector({ ...director, firstName, secondName });
        setEditModalOpen(false);
    };

    const handleDelete = () => {
        setDeleteModalOpen(false);
        navigate('/directors');
    };

    return (
        <div>
            <h1>Details</h1>
            <div>
                <h4>Director</h4>
                <hr />
                <dl style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '10px' }}>
                    <dt style={{ fontWeight: 'bold' }}>First Name</dt>
                    <dd>{director.firstName}</dd>

                    <dt style={{ fontWeight: 'bold' }}>Second Name</dt>
                    <dd>{director.secondName}</dd>
                </dl>
            </div>
            <div style={{ marginTop: '20px' }}>
                <button className="btn" onClick={() => setEditModalOpen(true)} style={{ marginRight: '10px' }}>Edit</button>
                <button className="btn btn-danger" onClick={() => setDeleteModalOpen(true)} style={{ marginRight: '10px' }}>Delete</button>
                <Link to="/directors">Back to List</Link>
            </div>

            <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Director">
                <form onSubmit={handleEdit}>
                    <div className="form-group">
                        <label>First Name</label>
                        <input value={firstName} onChange={e => setFirstName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Second Name</label>
                        <input value={secondName} onChange={e => setSecondName(e.target.value)} required />
                    </div>
                    <div className="btn-group">
                        <button type="submit" className="btn">Save</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setEditModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Director">
                <p>Are you sure you want to delete this director?</p>
                <dl style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '5px' }}>
                    <dt style={{ fontWeight: 'bold' }}>Name:</dt><dd>{director.firstName} {director.secondName}</dd>
                </dl>
                <div className="btn-group">
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
                    <button className="btn btn-secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</button>
                </div>
            </Modal>
        </div>
    );
}
