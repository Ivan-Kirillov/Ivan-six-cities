// import { TPoint } from '../types/types-mock';
// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
export const getCurrentCity = <TPoint, TCity>(points: TPoint[], DEFAULT_CITY_NAME: string): TCity => points.find((point: TPoint) => point.city.name === DEFAULT_CITY_NAME)?.city as TCity;
