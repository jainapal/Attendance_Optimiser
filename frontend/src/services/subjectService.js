import axios from "axios";

const API = `${import.meta.env.VITE_BACKEND_URL}/subjects`;

export const getSubjects = async () => {
  const token = localStorage.getItem("matrix_token");

  const res = await axios.get(API, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};


export const attendClass = async (subjectId) => {
  const token = localStorage.getItem("matrix_token");

  const res = await axios.put(
    `${API}/${subjectId}/attend`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
};

export const missClass = async (subjectId) => {
  const token = localStorage.getItem("matrix_token");

  const res = await axios.put(
    `${API}/${subjectId}/miss`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
};

export const addSubject = async (subject) => {
  const token = localStorage.getItem("matrix_token");

  const res = await axios.post(API, subject , {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const deleteSubject = async (subjectId) => {
  const token = localStorage.getItem("matrix_token");

  await axios.delete(`${API}/${subjectId}` , {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const overrideAttendance = async (subjectId, data) => {
  const token = localStorage.getItem("matrix_token");

    const res = await axios.put(
      `${API}/${subjectId}/override`,
      data , {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
  
    return res.data;
};