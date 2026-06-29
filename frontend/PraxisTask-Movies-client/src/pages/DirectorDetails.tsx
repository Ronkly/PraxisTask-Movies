import { ItemDetails } from '../components/ItemDetails';
import { directorConfig } from '../types/config';
import type { Director } from '../types/dataTypes';

export function DirectorDetails() {
  return <ItemDetails<Director> config={directorConfig} />;
}