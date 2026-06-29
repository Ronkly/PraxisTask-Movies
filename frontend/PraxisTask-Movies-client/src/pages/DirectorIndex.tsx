import { ItemIndex } from '../components/ItemIndex';
import { directorConfig } from '../types/config';
import type { Director } from '../types/dataTypes';

export function DirectorIndex() {
  return (<ItemIndex<Director> config={directorConfig} />);
}
