import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import axios from 'axios';
import {
  getSubjects,
  attendClass,
  missClass,
  addSubject,
  deleteSubject,
  overrideAttendance,
} from "./services/subjectService";

import { WEEK_DAYS, DAYS_OF_WEEK } from "./constants/weekDays";
import LoginPage from "./pages/LoginPage";
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from "./pages/DashboardPage";
import LeavePlanner from "./pages/LeavePlanner";
import GoalPlannerPage from "./pages/GoalPlannerPage";
import AnalyticsPage from "./pages/AnalyticsPage";

import { getSmartNotification } from "./utils/notificationUtils";
import { calculateMetrics, calculateOverallStats } from "./utils/attendanceCalculator";

const BACKEND_URL = import.meta.env.VITE_API_URL;




export default function App() {

  // Dynamic Real-Time Auth State
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('matrix_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('matrix_token') || null);

  // Authentication Form Fields Staging
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasDashboard, setHasDashboard] = useState(false);

  
  
  const [isManageMode, setIsManageMode] = useState(false);

  // Onboarding template
  const [templateSubjects, setTemplateSubjects] = useState([
    { name: 'Engineering Mathematics', attended: '', total: '', days:[] },
    { name: 'Data Structures & Algorithms', attended: '', total: '', days:[]},
    { name: 'Operating Systems', attended: '', total: '', days: [] },
    { name: 'Database Management Systems', attended: '', total: '', days: [] }
  ]);

  const [quickAddName, setQuickAddName] = useState('');
  const [quickAddAttended, setQuickAddAttended] = useState(0);
  const [quickAddTotal, setQuickAddTotal] = useState(0);
  const [quickAddDays, setQuickAddDays] = useState([]);
  const [editingSubjectId, setEditingSubjectId] = useState(null);
  const [editAttended, setEditAttended] = useState("");
  const [editTotal, setEditTotal] = useState("");
  const [editName, setEditName] = useState("");
  const [editDays, setEditDays] = useState([]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  
  const fetchDashboardStatus = async () => {
    if(!user || !user.id) return;
    try {
      setLoading(true);
      const data = await getSubjects();
      if (data.length > 0) {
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
  

  // Re run this effect instantly whenever user logs in or logs out
  useEffect(() => {
    if(user){
      fetchDashboardStatus();
    }
    else{
      setLoading(false);
    }
    
  }, [user]);


  // Initialize Google Sign-In Element
  useEffect(() => {
    /* global google */
    if (window.google && (!user || !token)) {
      google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com", // Replace later when you get a Client ID from Google Console
        callback: async (response) => {
          try {
            setLoading(true);
            const res = await axios.post(`${BACKEND_URL}/auth/google-login`, {
              credential: response.credential
            });
            
            localStorage.setItem('matrix_token', res.data.token);
            localStorage.setItem('matrix_user', JSON.stringify(res.data.user));
            
            setToken(res.data.token);
            setUser(res.data.user);
          } catch (err) {
            alert("Google Sign-in failed to initialize session.",err);
          } finally {
            setLoading(false);
          }
        }
      });

      google.accounts.id.renderButton(
        document.getElementById("googleSignInBtn"),
        { theme: "dark", size: "large", width: "100%", text: "continue_with" }
      );
    }
  }, [user, token, isRegistering]);

  


  const handleTemplateChange = (index, field, value) => {
    const updated = [...templateSubjects];
    updated[index][field] = value;
    setTemplateSubjects(updated);
  };

  const removeTemplateSubject = (index) => {
    setTemplateSubjects(templateSubjects.filter((_, i) => i !== index));
  };

  const addBlankTemplateSubject = () => {
    setTemplateSubjects([...templateSubjects, { name: '', attended: '', total: '', days: [] }]);
  };

  const toggleDay = (subjectIndex, day) => {
    const updated = [...templateSubjects];
  
    if (updated[subjectIndex].days.includes(day)) {
      updated[subjectIndex].days =
        updated[subjectIndex].days.filter(d => d !== day);
    } else {
      updated[subjectIndex].days.push(day);
    }
  
    setTemplateSubjects(updated);
  };

  const activateDashboard = async () => {
    const token = localStorage.getItem("matrix_token");
    
    //Filter out empty rows
    const validSubjects = templateSubjects.filter(sub => sub.name.trim() !== '');
    if (validSubjects.length === 0) return alert("Please add at least one valid subject!");
    
    //Ensure strict integer parsing so MONGODB doesn't reject strings
    const processedSubjects = validSubjects.map(sub => ({
      name: sub.name.trim(),
      attended: sub.attended === '' ? 0 : parseInt(sub.attended, 10),
      total: sub.total === '' ? 0 : parseInt(sub.total, 10),
      days: sub.days
    }));

    try {
      setLoading(true);
      //send initialisation payload to backend
      const res = await axios.post(
        `${BACKEND_URL}/subjects/initialize`,
        {
          customizedSubjects: processedSubjects,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // if backend returns newly created subject, set them directly
      if(res.data && res.data.subjects){
        setSubjects(res.data.subjects);
        setHasDashboard(true);
      }
      else await fetchDashboardStatus();
    } catch (err) {
      alert("Could not initialise your profile")
    }
    finally{
      setLoading(false);
    }
  };

  const handleAttendance = async (id, action) => {
    try {
      const updatedSubject =
        action === "attend"
          ? await attendClass(id)
          : await missClass(id);
  
      setSubjects((prevSubjects) =>
        prevSubjects.map((sub) =>
          sub._id === id ? updatedSubject : sub
        )
      );
    } catch (err) {
      alert("Error updating attendance.");
      
    }
  };

  const handleDropSubject = async (id) => {
    if (!window.confirm("Drop this subject permanently?")) return;
  
    try {
      await deleteSubject(id);
  
      setSubjects((prevSubjects) =>
        prevSubjects.filter((sub) => sub._id !== id)
      );
    } catch (err) {
      alert("Error dropping subject.");
      
    }
  };

  const handleQuickAddSubject = async (e) => {
    e.preventDefault();
  
    if (!quickAddName.trim()) {
      alert("Enter subject name.");
      return;
    }
    if (quickAddAttended > quickAddTotal) {
      alert("Attended classes cannot exceed total classes.");
      return;
    }
    if (quickAddDays.length === 0) {
      alert("Select at least one lecture day.");
      return;
    }
  
    try {
      const newSubject = await addSubject({
        name: quickAddName.trim(),
        attended: Number(quickAddAttended),
        total: Number(quickAddTotal),
        days: quickAddDays,
      });
  
      setSubjects((prevSubjects) => [...prevSubjects, newSubject]);

      //Reset Form
      setQuickAddName("");
      setQuickAddAttended(0);
      setQuickAddTotal(0);
      setQuickAddDays([]);
  
    } catch (err) {
      alert("Error adding subject.");
      
    }
  };

  const saveManualCorrection = async (id) => {
    // Validation
    if (!editName.trim()) {
      alert("Course name cannot be empty.");
      return;
    }
  
    if (Number(editAttended) > Number(editTotal)) {
      alert("Attended classes cannot exceed total classes.");
      return;
    }
  
    if (editDays.length === 0) {
      alert("Please select at least one lecture day.");
      return;
    }
  
    try {
      const updatedSubject = await overrideAttendance(id, {
        name: editName.trim(),
        attended: Number(editAttended),
        total: Number(editTotal),
        days: editDays,
      });
  
      setSubjects((prevSubjects) =>
        prevSubjects.map((sub) =>
          sub._id === id ? updatedSubject : sub
        )
      );
  
      // Close edit mode
      setEditingSubjectId(null);
  
      // Clear edit state
      setEditName("");
      setEditAttended(0);
      setEditTotal(0);
      setEditDays([]);
  
    } catch (err) {
      alert("Error updating subject.");
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) return alert("Email and Password are required!");
    if (isRegistering && !authName.trim()) return alert("Name is required for signup!");

    try {
      setLoading(true);
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login-or-register`, {
        email: authEmail.trim(),
        name: isRegistering ? authName.trim() : "Returning Student",
        password: authPassword.trim(),  //sent securely
        isRegistering: isRegistering // tells backend whether to create or check
      });

      const { token, user: activeUser } = response.data;

      // Lock it down securely into local storage memory
      localStorage.setItem('matrix_token', token);
      localStorage.setItem('matrix_user', JSON.stringify(activeUser));

      // Wake up the state
      setToken(token);
      setUser(activeUser);
      setAuthPassword(''); //clear password from memory after successful login
    } catch (err) {
      alert(`Auth failure: ${err.response?.data?.error || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setToken(null);
    setSubjects([]);
    setHasDashboard(false); //clean slate for next session
  };

  

  const totalAttended = subjects.reduce((acc, curr) => acc + curr.attended, 0);
  const totalClasses = subjects.reduce((acc, curr) => acc + curr.total, 0);
  const globalPercentage = totalClasses === 0 ? "100.0" : ((totalAttended / totalClasses) * 100).toFixed(1);

  if (loading) {
    return (
      <div className="max-w-md mx-auto min-h-screen bg-slate-900 flex items-center justify-center">
        <RefreshCw className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  // --- SCREEN 0: PREMIUM AUTHENTICATION SCREEN ---
  if (!user || !token) {
    return (
      <LoginPage
      authEmail={authEmail}
      setAuthEmail={setAuthEmail}
      authName={authName}
      setAuthName={setAuthName}
      authPassword={authPassword}
      setAuthPassword={setAuthPassword}
      isRegistering={isRegistering}
      setIsRegistering={setIsRegistering}
      handleAuthSubmit={handleAuthSubmit}
    />
    );
  }

  // --- SCREEN A: MID-SEMESTER ONBOARDING SETUP ---
  if (!hasDashboard) {
    
    return (
      <OnboardingPage
      templateSubjects={templateSubjects}
      handleTemplateChange={handleTemplateChange}
      removeTemplateSubject={removeTemplateSubject}
      addBlankTemplateSubject={addBlankTemplateSubject}
      toggleDay={toggleDay}
      activateDashboard={activateDashboard}
      WEEK_DAYS={WEEK_DAYS}
    />
    
    );
  }
 

  // --- SCREEN B: PREMIUM TRACKING DASHBOARD ---
  
  const overall = calculateOverallStats(subjects);
 
  const todayString = DAYS_OF_WEEK[new Date().getDay()];
  // Filter the subjects that are scheduled to happen today
  const todaysSubjects = subjects.filter(sub => sub.days && sub.days.includes(todayString));
  const notification = getSmartNotification(subjects, overall);

  if (currentPage === "leavePlanner") {
    return (
      <LeavePlanner
      subjects={subjects}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      menuOpen={menuOpen}
      setMenuOpen={setMenuOpen}
      user={user}
      isManageMode={false}
      setIsManageMode={setIsManageMode}
      setEditingSubjectId={setEditingSubjectId}
      handleLogout={handleLogout}
      />
    );
  }

  if (currentPage === "goalPlanner") {
    return (
    <GoalPlannerPage 
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      menuOpen={menuOpen}
      setMenuOpen={setMenuOpen}
      user={user}
      isManageMode={false}
      setIsManageMode={setIsManageMode}
      setEditingSubjectId={setEditingSubjectId}
      handleLogout={handleLogout}
    />
    );
  }
  
  if (currentPage === "analytics") {
    return (
    <AnalyticsPage
    currentPage={currentPage}
    setCurrentPage={setCurrentPage}
    menuOpen={menuOpen}
    setMenuOpen={setMenuOpen}
    user={user}
    isManageMode={false}
    setIsManageMode={setIsManageMode}
    setEditingSubjectId={setEditingSubjectId}
    handleLogout={handleLogout}
    />
    );
  }

  return (

    <DashboardPage
      isManageMode={isManageMode}
      setIsManageMode={setIsManageMode}
      setEditingSubjectId={setEditingSubjectId}
      handleLogout={handleLogout}
      overall={overall}
      notification={notification}
      globalPercentage={globalPercentage}
      totalAttended={totalAttended}
      totalClasses={totalClasses}
      todayString={todayString}
      todaysSubjects={todaysSubjects}
      handleAttendance={handleAttendance}
      quickAddName={quickAddName}
      setQuickAddName={setQuickAddName}
      quickAddAttended={quickAddAttended}
      setQuickAddAttended={setQuickAddAttended}
      quickAddTotal={quickAddTotal}
      setQuickAddTotal={setQuickAddTotal}
      editName={editName}
      setEditName={setEditName}
      editDays={editDays}
      setEditDays={setEditDays}
      quickAddDays={quickAddDays}
      setQuickAddDays={setQuickAddDays}
      handleQuickAddSubject={handleQuickAddSubject}
      subjects={subjects}
      editingSubjectId={editingSubjectId}
      editAttended={editAttended}
      editTotal={editTotal}
      setEditAttended={setEditAttended}
      setEditTotal={setEditTotal}
      saveManualCorrection={saveManualCorrection}
      handleDropSubject={handleDropSubject}
      calculateMetrics={calculateMetrics}

      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      menuOpen={menuOpen}
      setMenuOpen={setMenuOpen}
      user={user}
    />
  );
}