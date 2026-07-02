import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { mapFormData } from '../types/config';
import type { EntityConfig } from '../types/config';

interface Props<T> {
    config: EntityConfig<T>;
    fieldsContext?: Record<string, any[]>;
}

const PAGE_SIZE = 10;
const DEBOUNCE_MS = 400;

export function ItemIndex<T extends { id?: number }>({ config, fieldsContext }: Props<T>) {
    const { user } = useAuth();
    const [items, setItems] = useState<T[]>([]);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isFilterModalOpen, setFilterModalOpen] = useState(false);
    const [loading, setLoading] = useState<boolean>(true); // true only until the very first load completes, never set back to true
    const [isFetching, setIsFetching] = useState(false);   // true during every reload after that — does NOT unmount the page
    const [formData, setFormData] = useState<Record<string, any>>({});

    const isMovie = config.routePrefix === 'movies';

    // Live search / filter / pagination state (movie only)
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [genreFilter, setGenreFilter] = useState<number | ''>('');
    const [yearFilter, setYearFilter] = useState<number | ''>('');
    const [debouncedYearFilter, setDebouncedYearFilter] = useState<number | ''>('');
    const [page, setPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

    // Guards against a slow earlier request overwriting a faster, newer one's result
    const requestIdRef = useRef(0);

    // Debounce: the input shows every keystroke instantly, but the actual API call
    // only fires 400ms after typing stops
    useEffect(() => {
        const handle = setTimeout(() => setDebouncedSearchTerm(searchTerm), DEBOUNCE_MS);
        return () => clearTimeout(handle);
    }, [searchTerm]);

    useEffect(() => {
        const handle = setTimeout(() => setDebouncedYearFilter(yearFilter), DEBOUNCE_MS);
        return () => clearTimeout(handle);
    }, [yearFilter]);

    const loadItems = async () => {
        const requestId = ++requestIdRef.current;
        setIsFetching(true);
        try {
            if (isMovie && config.movieApi) {
                const result = await config.movieApi.search({
                    search: debouncedSearchTerm || undefined,
                    genreId: genreFilter === '' ? undefined : genreFilter,
                    year: debouncedYearFilter === '' ? undefined : debouncedYearFilter,
                    page,
                    pageSize: PAGE_SIZE,
                });
                if (requestId !== requestIdRef.current) return; // a newer request started — drop this stale result
                setItems(result.items as unknown as T[]);
                setTotalCount(result.totalCount);
            } else {
                const data = await config.api.getAll();
                if (requestId !== requestIdRef.current) return;
                setItems(data);
            }
        } catch (error) {
            console.error("Error loading items:", error);
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
                setIsFetching(false);
            }
        }
    };

    // Initial load for non-movie entities — runs once
    useEffect(() => {
        if (isMovie) return;
        loadItems();
    }, []);

    // Movie: re-fetch whenever the debounced search/year, genre, or page changes.
    // Does NOT touch `loading`, so the page (search box included) never unmounts.
    useEffect(() => {
        if (!isMovie) return;
        loadItems();
    }, [isMovie, debouncedSearchTerm, genreFilter, debouncedYearFilter, page]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        setPage(1);
    };

    const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setYearFilter(e.target.value === '' ? '' : Number(e.target.value));
        setPage(1);
    };

    const handleGenreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setGenreFilter(e.target.value === '' ? '' : Number(e.target.value));
        setPage(1);
    };

    const clearFilters = () => {
        setGenreFilter('');
        setYearFilter('');
        setDebouncedYearFilter(''); // bypass the debounce timer so Clear takes effect immediately
        setPage(1);
    };

    const applyFilters = () => {
        setDebouncedYearFilter(yearFilter); // flush the timer so Apply doesn't wait out the debounce
        setFilterModalOpen(false);
    };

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

    const handlePageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        if (!Number.isNaN(value) && value >= 1 && value <= totalPages) {
            setPage(value);
        }
    };

    const getFieldOptions = (fieldName: string) => {
        if (fieldName === 'directors') {
            return fieldsContext?.directors?.map((d: any) => ({ value: d.id, label: `${d.firstName} ${d.secondName}` })) || [];
        }
        if (fieldName === 'genres') {
            return fieldsContext?.genres?.map((g: any) => ({ value: g.id, label: g.name })) || [];
        }
        return [];
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Index</h1>
            <div>
                {isMovie && (
                    <>
                        <input
                            type="text"
                            placeholder="Search by title or description..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            style={{ marginRight: '8px' }}
                        />
                        <button type="button" className="btn" onClick={() => setFilterModalOpen(true)}>
                            Filter
                        </button>
                        {(genreFilter !== '' || yearFilter !== '') && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                style={{ marginLeft: '8px' }}
                                onClick={clearFilters}
                            >
                                Clear Filters
                            </button>
                        )}
                        {isFetching && (
                            <span style={{ marginLeft: '8px', color: '#888' }}>Searching…</span>
                        )}
                    </>
                )}
                <p>
                    {user?.role === 'Admin' && (
                        <>
                            <button className="btn" onClick={() => setAddModalOpen(true)}>Create New</button>
                        </>
                    )}
                </p>
            </div>
            <table
                className="table"
                style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px', opacity: isFetching ? 0.6 : 1 }}
            >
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
            {isMovie && (
                <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                        type="button"
                        className="btn"
                        disabled={page <= 1}
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                    >
                        &larr;
                    </button>
                    <span>
                        Page{' '}
                        <input
                            type="number"
                            min={1}
                            max={totalPages}
                            value={page}
                            onChange={handlePageInput}
                            style={{ width: '50px', textAlign: 'center' }}
                        />
                        {' '}of {totalPages}
                    </span>
                    <button
                        type="button"
                        className="btn"
                        disabled={page >= totalPages}
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    >
                        &rarr;
                    </button>
                </div>
            )}
            {isMovie && (
                <Modal isOpen={isFilterModalOpen} onClose={() => setFilterModalOpen(false)} title="Filter Movies">
                    <div className="form-group">
                        <label>Genre</label>
                        <select value={genreFilter} onChange={handleGenreChange}>
                            <option value="">All</option>
                            {(fieldsContext?.genres ?? []).map((genre: any) => (
                                <option key={genre.id} value={genre.id}>{genre.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Release Year</label>
                        <input
                            type="number"
                            placeholder="e.g. 2020"
                            value={yearFilter}
                            onChange={handleYearChange}
                        />
                    </div>
                    <div className="btn-group">
                        <button type="button" className="btn" onClick={applyFilters}>Apply</button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => { clearFilters(); setFilterModalOpen(false); }}
                        >
                            Reset
                        </button>
                    </div>
                </Modal>
            )}
            {user?.role === 'Admin' && (
                <>
                    <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title={`Create New`}>
                        <form onSubmit={handleAdd}>
                            {config.fields.map(field => (
                                <div key={field.name} className="form-group">
                                    <label>{field.label}</label>
                                    {field.type === 'multiselect' ? (
                                        <select
                                            multiple
                                            value={formData[field.name] || []}
                                            onChange={e => setFormData(prev => ({
                                                ...prev,
                                                [field.name]: Array.from(e.target.selectedOptions, o => Number(o.value))
                                            }))}
                                            required={field.required}
                                        >
                                            {getFieldOptions(field.name).map(opt => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    ) : field.type === 'select' ? (
                                        <select
                                            value={formData[field.name] || ''}
                                            onChange={e => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                                            required={field.required}
                                        >
                                            <option value="">Select an option</option>
                                            {(field.options || []).map(opt => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input
                                            type={field.type}
                                            value={formData[field.name] || ''}
                                            onChange={e => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                                            required={field.required}
                                        />
                                    )}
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