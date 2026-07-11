import { getDatesBetween, getDayName } from "./dateUtils";
import { generateRecoveryPlan } from "./recoveryPlanner";


export function countMissedClasses(subject, startDate, endDate) {
  const dates = getDatesBetween(startDate, endDate);

  let missed = 0;

  for (const date of dates) {
    const dayName = getDayName(date);

    if (subject.days.includes(dayName)) {
      missed++;
    }
  }

  return missed;
}

export function calculateSubjectImpact(
    subject,
    startDate,
    endDate
  ) {
    const missed = countMissedClasses(
      subject,
      startDate,
      endDate
    );
  
    const newAttended = subject.attended;
  
    const newTotal = subject.total + missed;
  
    const percentage =
      newTotal === 0
        ? 100
        : (newAttended / newTotal) * 100;
  
    return {
      ...subject,
  
      missedClasses: missed,
  
      projectedAttended: newAttended,
  
      projectedTotal: newTotal,
  
      projectedPercentage: Number(
        percentage.toFixed(1)
      ),
    };
  }

export function calculateOverallImpact(subjectsAfterLeave) {
    let totalAttended = 0;
    let totalClasses = 0;
  
    subjectsAfterLeave.forEach((subject) => {
      totalAttended += subject.projectedAttended;
      totalClasses += subject.projectedTotal;
    });
  
    const percentage =
      totalClasses === 0
        ? 100
        : (totalAttended / totalClasses) * 100;
  
    return {
      totalAttended,
      totalClasses,
      overallPercentage: Number(percentage.toFixed(1)),
    };
  }

export function isLeaveSafe(
    subjectsAfterLeave,
    targetAttendance
  ) {
    const unsafeSubjects = subjectsAfterLeave.filter(
      (subject) =>
        subject.projectedPercentage < targetAttendance
    );
  
    return {
      safe: unsafeSubjects.length === 0,
      unsafeSubjects,
    };
  }

export function analyzeLeave(
    subjects,
    startDate,
    endDate,
    targetAttendance
  ) {
    const projectedSubjects = subjects.map((subject) =>
      calculateSubjectImpact(subject, startDate, endDate)
    );
  
    const overall = calculateOverallImpact(projectedSubjects);
  
    const safety = isLeaveSafe(
      projectedSubjects,
      targetAttendance
    );

    const recoveryPlan = generateRecoveryPlan(
        projectedSubjects,
        targetAttendance
    );
  
    return {
      projectedSubjects,
      overall,
      safety,
      recoveryPlan
    };
  }