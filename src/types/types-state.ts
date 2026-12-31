import {store} from '../store/index.js';

export type State = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export type TAuthorizationStatus = {
  Auth: 'AUTH';
  NoAuth: 'NO_AUTH';
  Unknown: 'UNKNOWN';
}
