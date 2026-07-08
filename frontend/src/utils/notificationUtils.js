export const getSmartNotification = (subjects, overall) => {
    if (subjects.length === 0) {
      return {
        type: "warning",
        message: "Add your semester timetable subjects to begin tracking!",
      };
    }
  
    const criticalSubject = subjects.find((sub) => {
      if (sub.total === 0) return false;
      return (sub.attended / sub.total) * 100 < 75;
    });
  
    if (criticalSubject) {
      return {
        type: "danger",
        message: `Attendance Danger: "${criticalSubject.name}" is below 75%.`,
      };
    }
  
    if (overall.percentage >= 75) {
      return {
        type: "success",
        message: "Great job! Your overall attendance is above 75%.",
      };
    }
  
    return {
      type: "warning",
      message: "Your overall attendance is below 75%. Attend more classes.",
    };
  };