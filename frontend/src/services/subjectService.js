import axios from "axios";

const API = "http://localhost:5001/api/subjects";

export const getSubjects = async (userId) => {
  const res = await axios.get(`${API}/${userId}`);
  return res.data;
};

export const attendClass = async (subjectId) => {
  const res = await axios.put(`${API}/${subjectId}/attend`);
  return res.data;
};

export const missClass = async (subjectId) => {
  const res = await axios.put(`${API}/${subjectId}/miss`);
  return res.data;
};

export const addSubject = async (subject) => {
  const res = await axios.post(API, subject);
  return res.data;
};

export const deleteSubject = async (subjectId) => {
  await axios.delete(`${API}/${subjectId}`);
};

export const overrideAttendance = async (subjectId, data) => {
    const res = await axios.put(
      `${API}/${subjectId}/override`,
      data
    );
  
    return res.data;
  };