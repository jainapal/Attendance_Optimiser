export const calculateMetrics = (attended, total) => {
    const currentPercent = total === 0 ? 100 : (attended / total) * 100;
    const projectedPercentIfMiss = (attended / (total + 1)) * 100;
    const canSkipToday = total === 0 ? true : projectedPercentIfMiss >= 75;
  
    let maxConsecutiveSkips = Math.floor((attended - 0.75 * total) / 0.75);
    maxConsecutiveSkips = Math.max(0, maxConsecutiveSkips);
  
    let requiredStreak = Math.ceil((0.75 * total - attended) / 0.25);
    requiredStreak = Math.max(0, requiredStreak);
  
    return {
      current: currentPercent.toFixed(1),
      canSkipToday,
      maxConsecutiveSkips,
      requiredStreak,
    };
  };
  
  export const calculateOverallStats = (subjects) => {
    let totalAttended = 0;
    let totalClasses = 0;
  
    subjects.forEach((sub) => {
      totalAttended += sub.attended;
      totalClasses += sub.total;
    });
  
    const percentage =
      totalClasses > 0
        ? ((totalAttended / totalClasses) * 100).toFixed(1)
        : "0.0";
  
    return {
      totalAttended,
      totalClasses,
      percentage: parseFloat(percentage),
    };
  };