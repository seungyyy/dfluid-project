export const PATTRRN_CONST = Object.freeze({
  EMAIL: /^([-_.]?[0-9a-zA-Z])([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*\.[a-zA-Z]{2,3}$/i
});

export const STRING_CONST = Object.freeze({
  BLANK: '',
  SLASH: '/',
  ALL: 'All'
});

export const MATCH_STATE_CONST = Object.freeze({
  INIT: 'INIT',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR'
} as const);

export type MatchState = (typeof MATCH_STATE_CONST)[keyof typeof MATCH_STATE_CONST];
