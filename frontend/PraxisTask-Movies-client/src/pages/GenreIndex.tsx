import { ItemIndex } from '../components/ItemIndex';
import type { Genre } from '../types/dataTypes';
import { genreConfig } from '../types/config';

export function GenreIndex() {
    return (<ItemIndex<Genre> config={genreConfig} />);
}
