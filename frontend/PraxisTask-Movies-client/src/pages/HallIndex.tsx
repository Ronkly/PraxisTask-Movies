import { ItemIndex } from '../components/ItemIndex';
import { hallConfig } from '../types/config';
import type { Hall } from '../types/dataTypes';

export function HallIndex() {
  return (<ItemIndex<Hall> config={hallConfig} />);
}
