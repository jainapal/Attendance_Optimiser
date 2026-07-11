import { getDayName, getDatesBetween } from "./dateUtils";

export function getEndDateFromLeaveDays(startDate, leaveDays) {
  let current = new Date(startDate);

  let remaining = Number(leaveDays);

  while (remaining > 1) {
    current.setDate(current.getDate() + 1);

    const day = getDayName(current);

    // Ignore weekends for now
    if (day !== "Saturday" && day !== "Sunday") {
      remaining--;
    }
  }

  return current;
}

export function countCollegeLeaveDays(startDate, endDate) {
  const dates = getDatesBetween(startDate, endDate);

  let count = 0;

  dates.forEach(date => {
    const day = getDayName(date);

    if (day !== "Saturday" && day !== "Sunday") {
      count++;
    }
  });

  return count;
}