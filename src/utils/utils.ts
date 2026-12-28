import { clsx, type ClassValue } from 'clsx';
import { size } from 'lodash';
import { twMerge } from 'tailwind-merge';

import { MATCH_STATE_CONST, MatchState, PATTRRN_CONST } from '~helper/const';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const getMatchState = (value: string): MatchState => {
  if (size(value) === 0) return MATCH_STATE_CONST.INIT;

  const match = PATTRRN_CONST.EMAIL.exec(value);

  return match ? MATCH_STATE_CONST.SUCCESS : MATCH_STATE_CONST.ERROR;
};
