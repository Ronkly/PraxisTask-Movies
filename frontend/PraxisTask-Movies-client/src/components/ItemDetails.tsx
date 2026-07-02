import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Modal } from './Modal';
import { mapFormData } from '../types/config';
import type { EntityConfig, FieldConfig } from '../types/config';
import { useAuth } from '../context/AuthContext';

interface Props<T> {
    config: EntityConfig<T>;
    fieldsContext?: Record<string, any[]>;
}

function renderFieldValue<T>(field: FieldConfig<T>, item: T): React.ReactNode {
    const raw = (item as any)[field.name];

    if (raw === null || raw === undefined || raw === '') return '—';

    if (field.type === 'multiselect') {
        if (field.name === 'directors') {
            const dirs = (item as any).directors as any[];
            if (!dirs?.length) return '—';
            return dirs.map(d => `${d.firstName} ${d.secondName}`).join(', ');
        }
        if (field.name === 'genres') {
            const genres = (item as any).genres as any[];
            if (!genres?.length) return '—';
            return genres.map(g => g.name).join(', ');
        }
        return String(raw);
    }

    if (field.type === 'date') {
        return new Date(raw).toLocaleDateString();
    }

    return String(raw);
}

export function ItemDetails<T extends { id?: number }>({ config, fieldsContext }: Props<T>) {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [item, setItem] = useState<T | null>(null);
    const [formData, setFormData] = useState<Record<string, any>>({});
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteError, setDeleteError] = useState('');

    useEffect(() => {
        const loadData = async () => {
            if (id) {
                const data = await config.api.getById(Number(id));
                setItem(data);

                const mappedFormData: Record<string, any> = { ...data };
                if (data && (data as any).directors) {
                    mappedFormData.directors = (data as any).directors.map((d: any) => d.id);
                }
                if (data && (data as any).genres) {
                    mappedFormData.genres = (data as any).genres.map((g: any) => g.id);
                }
                setFormData(mappedFormData);
            }
        };
        loadData();
    }, [id, config]);

    const handleEdit = async (e: React.FormEvent) => {
        e.preventDefault();
        const mappedData = mapFormData<T>(formData, config.fields);

        await config.api.update(Number(id), mappedData);

        setEditModalOpen(false);
        const data = await config.api.getById(Number(id));
        setItem(data);
    };

    const handleDelete = async () => {
        setDeleteError('');
        try {
            await config.api.delete(Number(id));
            setDeleteModalOpen(false);
            navigate(-1);
        } catch (error: any) {
            setDeleteError(error?.response?.data?.error || 'Failed to delete item.');
        }
    };

    const handleChange = (name: string, value: any) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const getFieldOptions = (fieldName: string) => {
        if (fieldName === 'directors') {
            return fieldsContext?.directors?.map(d => ({ value: d.id, label: `${d.firstName} ${d.secondName}` })) || [];
        }
        if (fieldName === 'genres') {
            return fieldsContext?.genres?.map(g => ({ value: g.id, label: g.name })) || [];
        }
        return [];
    };

    if (!item) return <div>Loading...</div>;

    const isAdmin = user?.role === 'Admin';

    return (
        <div>
            <h1>Details</h1>

            {isAdmin && (
                <div>
                    <button onClick={() => setEditModalOpen(true)}>Edit</button>
                    <button onClick={() => setDeleteModalOpen(true)}>Delete</button>
                </div>
            )}

            <table>
                <tbody>
                    {config.fields.map(field => (
                        <tr key={field.name}>
                            <td><strong>{field.label}</strong></td>
                            <td>{renderFieldValue(field, item)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {isAdmin && (
                <>
                    <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title="Edit">
                        <form onSubmit={handleEdit}>
                            {config.fields.map(field => {
                                const options = field.type === 'multiselect' ? getFieldOptions(field.name) : field.options;
                                return (
                                    <div className="form-group" key={field.name}>
                                        <label>{field.label}</label>
                                        {field.type === 'multiselect' ? (
                                            <select
                                                multiple
                                                value={formData[field.name] || []}
                                                onChange={e => handleChange(field.name, Array.from(e.target.selectedOptions, o => Number(o.value)))}
                                                required={field.required}
                                            >
                                                {options?.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                            </select>
                                        ) : field.type === 'select' ? (
                                            <select
                                                value={formData[field.name] ?? ''}
                                                onChange={e => handleChange(field.name, e.target.value)}
                                                required={field.required}
                                            >
                                                <option value="">Select an option</option>
                                                {(options || []).map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                            </select>
                                        ) : (
                                            <input
                                                type={field.type}
                                                value={formData[field.name] ?? ''}
                                                onChange={e => handleChange(field.name, e.target.value)}
                                                required={field.required}
                                            />
                                        )}
                                    </div>
                                );
                            })}
                            <button type="submit" className="btn">Save</button>
                        </form>
                    </Modal>

                    <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Item">
                        <p>Are you sure you want to delete this item?</p>
                        {deleteError && <p style={{ color: 'red' }}>{deleteError}</p>}
                        <div className="btn-group">
                            <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
                            <button className="btn btn-secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</button>
                        </div>
                    </Modal>
                </>
            )}
        </div>
    );
}
