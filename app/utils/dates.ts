// utils/date.ts  --> to calculate number of dates bteween two dates to lock a room in the hotel inventory of particular hotel in all those dates, In order to maintain the inventory of rooms available for booking in the hotel for those dates 
export function getDatesBetween(start: string, end: string) {
  const dates = [];
  let current = new Date(start);
  const last = new Date(end);

  while (current < last) {
    dates.push(current.toISOString().split("T")[0]);
    current.setDate(current.getDate() + 1);
  }

  return dates;
}