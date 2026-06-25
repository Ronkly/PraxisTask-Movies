import React, { useState } from 'react';
import { Modal } from '../components/Modal';

export function AdminIndex() {
    const [users, setUsers] = useState([
        { id: '1', email: 'admin@example.com', roles: ['Admin'] },
        { id: '2', email: 'user@example.com', roles: ['User'] }
    ]);
    const [isRoleModalOpen, setRoleModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [newRole, setNewRole] = useState('');

    const handleAssignRole = (e: React.FormEvent) => {
        e.preventDefault();
        setUsers(users.map(u => 
            u.id === selectedUser.id ? { ...u, roles: [...u.roles, newRole] } : u
        ));
        setRoleModalOpen(false);
        setNewRole('');
    };

    return (
        <div>
            <h1>Admin Panel - Manage Users</h1>
            <table className="table" style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px'}}>
                <thead>
                    <tr style={{borderBottom: '2px solid #ddd'}}>
                        <th style={{padding: '8px'}}>Email</th>
                        <th>Roles</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id} style={{borderBottom: '1px solid #ddd'}}>
                            <td style={{padding: '8px'}}>{user.email}</td>
                            <td>{user.roles.join(', ')}</td>
                            <td>
                                <button className="btn" onClick={() => { setSelectedUser(user); setRoleModalOpen(true); }}>
                                    Assign Role
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Modal isOpen={isRoleModalOpen} onClose={() => setRoleModalOpen(false)} title="Assign Role">
                <form onSubmit={handleAssignRole}>
                    <p>Assigning role to: {selectedUser?.email}</p>
                    <div className="form-group">
                        <label>Role</label>
                        <select value={newRole} onChange={e => setNewRole(e.target.value)} required style={{width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px'}}>
                            <option value="">Select a role</option>
                            <option value="Admin">Admin</option>
                            <option value="User">User</option>
                        </select>
                    </div>
                    <div className="btn-group">
                        <button type="submit" className="btn">Assign</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setRoleModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
