import { useState } from "react";

import {
  getSubjects,
  attendClass,
  missClass,
  addSubject,
  deleteSubject,
  overrideAttendance,
} from "../services/subjectService";

export default function useSubjects(user) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasDashboard, setHasDashboard] = useState(false);
  const fetchDashboardStatus = async () => {
    if (!user || !user.id) return;
  
    try {
      setLoading(true);
  
      const data = await getSubjects(user.id);
  
      if (data && data.length > 0) {
        setSubjects(data);
        setHasDashboard(true);
      } else {
        setHasDashboard(false);
      }
    } catch (err) {
      console.error("Error pulling database records:", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    subjects,
    setSubjects,
    loading,
    hasDashboard,
    fetchDashboardStatus,
  
  };
}