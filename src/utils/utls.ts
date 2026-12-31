export const getDateMonthYear = (currentDate: string) => {
  const date = new Date(currentDate);
  const myDate = date.toLocaleString('ru', { month: 'long', year: 'numeric' }).slice(0, -2);
  return myDate;
};

export const getRating = (rating: number) => Math.round(rating) * 20;

