import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { mapFormData } from '../types/config';
import type { EntityConfig } from '../types/config';

interface Props<T> {
    config: EntityConfig<T>;
    fieldsContext?: Record<string, any[]>;
}
export function ItemIndex<T extends { id?: number }>({ config }: Props<T>) {
    const [items, setItems] = useState<T[]>([]);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [formData, setFormData] = useState<Record<string, any>>({});

    const loadItems = async () => {
        try {
            const data = await config.api.getAll();
            setItems(data);
        } catch (error) {
            console.error("Error loading items:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        const mappedData = mapFormData<T>(formData, config.fields);
        try {
            await config.api.create(mappedData);
            setAddModalOpen(false);
            setFormData({});
            await loadItems();
        } catch (error) {
            console.error("Error creating an item:", error);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Movies Index</h1>
            <p>
                {useAuth().user?.role === 'Admin' && (
                    <>
                        <button className="btn" onClick={() => setAddModalOpen(true)}>Create New</button>
                    </>
                )}
            </p>
            <table className="table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid #ddd' }}>
                        {config.fields.map(field => (
                            <th key={field.name} style={{ padding: '8px' }}>{field.label}</th>
                        ))}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
                            {config.fields.map(field => {
                                const value = item[field.name as keyof T];

                                if (field.type === 'date' && value) {
                                    return (
                                        <td key={field.name} style={{ padding: '8px' }}>
                                            {new Date(value as string).toLocaleDateString()}
                                        </td>
                                    );
                                }

                                if (Array.isArray(value)) {
                                    return (
                                        <td key={field.name} style={{ padding: '8px' }}>
                                            {value.map((nestedItem: any) => {
                                                return nestedItem.name || `${nestedItem.firstName} ${nestedItem.secondName}`;
                                            }).join(', ')}
                                        </td>
                                    );
                                }

                                return (
                                    <td key={field.name} style={{ padding: '8px' }}>
                                        {String(value ?? '')}
                                    </td>
                                );
                            })}
                            <td>
                                <Link to={`/${config.routePrefix}/details/${item.id}`}>Details</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {useAuth().user?.role === 'Admin' && (
                <>
                    <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title={`Create New`}>
                        <form onSubmit={handleAdd}>
                            {config.fields.map(field => (
                                <div key={field.name} className="form-group">
                                    <label>{field.label}</label>
                                    <input
                                        type={field.type === 'multiselect' ? 'text' : field.type}
                                        value={formData[field.name] || ''}
                                        onChange={e => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                                        required={field.required}
                                    />
                                </div>
                            ))}
                            <div className="btn-group">
                                <button type="submit" className="btn">Create</button>
                                <button type="button" className="btn btn-secondary" onClick={() => setAddModalOpen(false)}>Cancel</button>
                            </div>
                        </form>
                    </Modal>
                </>
            )}
        </div>
    );
}