import { useEffect, useState } from 'react';
import { Modal } from '../components/Modal';
import { adminApi, type AdminUser } from '../api/adminApi';

export function AdminIndex() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);

    useEffect(() => {
        const loadUsers = async () => {
            setError('');
            try {
                const data = await adminApi.getAllUsers();
                setUsers(data);
            } catch (loadError: any) {
                setError(loadError.response?.data?.error || 'Failed to load users.');
            } finally {
                setLoading(false);
            }
        };

        loadUsers();
    }, []);

    const refreshUsers = async () => {
        const data = await adminApi.getAllUsers();
        setUsers(data);
    };

    const handleToggleAdmin = async (user: AdminUser) => {
        setError('');
        try {
            const isAdmin = user.roles.includes('Admin');
            const updated = isAdmin ? await adminApi.removeAdmin(user.userId) : await adminApi.makeAdmin(user.userId);

            setUsers(prev => prev.map(current => current.userId === updated.userId ? updated : current));
        } catch (toggleError: any) {
            setError(toggleError.response?.data?.error || 'Failed to update roles.');
        }
    };

    const handleToggleEmployee = async (user: AdminUser) => {
        setError('');
        try {
            const isEmployee = user.roles.includes('Employee');
            const updated = isEmployee ? await adminApi.removeEmployee(user.userId) : await adminApi.makeEmployee(user.userId);

            setUsers(prev => prev.map(current => current.userId === updated.userId ? updated : current));
        } catch (toggleError: any) {
            setError(toggleError.response?.data?.error || 'Failed to update roles.');
        }
    };

    const openDeleteModal = (user: AdminUser) => {
        setSelectedUser(user);
        setDeleteModalOpen(true);
    };

    const handleDeleteUser = async () => {
        if (!selectedUser) return;

        setError('');
        try {
            await adminApi.deleteUser(selectedUser.userId);
            setDeleteModalOpen(false);
            setSelectedUser(null);
            await refreshUsers();
        } catch (deleteError: any) {
            setError(deleteError.response?.data?.error || 'Failed to delete user.');
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Admin Panel - Manage Users</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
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
                        <tr key={user.userId} style={{borderBottom: '1px solid #ddd'}}>
                            <td style={{padding: '8px'}}>{user.email ?? '—'}</td>
                            <td>{user.roles.join(', ')}</td>
                            <td>
                                <button className="btn" onClick={() => handleToggleAdmin(user)} style={{ marginRight: '8px' }}>
                                    {user.roles.includes('Admin') ? 'Remove Admin' : 'Make Admin'}
                                </button>
                                <button className="btn" onClick={() => handleToggleEmployee(user)} style={{ marginRight: '8px' }}>
                                    {user.roles.includes('Employee') ? 'Remove Employee' : 'Make Employee'}
                                </button>
                                <button className="btn btn-danger" onClick={() => openDeleteModal(user)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete User">
                <p>Delete user: {selectedUser?.email}?</p>
                <p>This will remove the account and all its access.</p>
                <div className="btn-group">
                    <button type="button" className="btn btn-danger" onClick={handleDeleteUser}>Delete</button>
                    <button type="button" className="btn btn-secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</button>
                </div>
            </Modal>
        </div>
    );
}
