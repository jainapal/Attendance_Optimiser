import { analyzeLeave } from "./leavePlanner";
import { getEndDateFromLeaveDays } from "./leaveDays";

export function calculateMaximumSafeLeave(
  subjects,
  startDate,
  targetAttendance
) {
  let maximumSafe = 0;

  // Search up to one semester
  for (let days = 1; days <= 120; days++) {

    const endDate = getEndDateFromLeaveDays(
      startDate,
      days
    );

    const result = analyzeLeave(
      subjects,
      startDate,
      endDate,
      targetAttendance
    );

    if (result.safety.safe) {
      maximumSafe = days;
    } else {
      break;
    }
  }

  return maximumSafe;
}