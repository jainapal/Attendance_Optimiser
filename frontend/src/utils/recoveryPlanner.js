// Returns how many future lectures must be attended
// consecutively to reach the target attendance.

export function calculateRecoveryClasses(
    attended,
    total,
    targetAttendance
) {
    const target = targetAttendance / 100;

    // Already at target
    if (total === 0) {
        return 0;
    }

    const current = (attended / total) * 100;

    if (current >= targetAttendance) {
        return 0;
    }

    // Solve:
    //
    // (A + x)/(T + x) >= target
    //
    // x >= (target*T - A)/(1-target)

    const required =
        (target * total - attended) /
        (1 - target);

    return Math.max(0, Math.ceil(required));
}

export function generateRecoveryPlan(
    projectedSubjects,
    targetAttendance
) {
    return projectedSubjects
        .map(subject => {

            const requiredClasses =
                calculateRecoveryClasses(
                    subject.projectedAttended,
                    subject.projectedTotal,
                    targetAttendance
                );
            const finalPercentage = (
                ((subject.projectedAttended + requiredClasses) /
                    (subject.projectedTotal + requiredClasses)) * 100
            ).toFixed(1);

            return {

                ...subject,

                requiredRecoveryClasses: requiredClasses,
                finalPercentage: Number(finalPercentage),

            };

        })

        .filter(subject =>
            subject.requiredRecoveryClasses > 0
        );
}