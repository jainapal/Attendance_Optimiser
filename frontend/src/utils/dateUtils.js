const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  
  export function getDatesBetween(startDate, endDate) {
    const dates = [];
  
    const current = new Date(startDate);
    const end = new Date(endDate);
  
    while (current <= end) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
  
    return dates;
  }
  
  export function getDayName(date) {
    return DAYS[date.getDay()];
  }