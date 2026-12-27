import {createAction} from '@reduxjs/toolkit';
import { TCity } from '../types/types-mock';

export const getPoints = createAction('main/getPoints');
export const changeCity = createAction<{currentCity: TCity | undefined}>('main/changeCity');
