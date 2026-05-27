import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const uploadPDF = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post("http://127.0.0.1:8000/upload-pdf", formData);

    console.log("✅ FULL RESPONSE:", res);
    console.log("✅ RESPONSE DATA:", res.data);

    return res.data;
  } catch (error) {
    console.log("❌ AXIOS ERROR:", error);
    console.log("❌ ERROR RESPONSE:", error?.response?.data);

    throw error;
  }
};

export const askQuestion = async (query) => {
  const res = await axios.post(`${BASE_URL}/ask`, {
    query,
  });

  return res.data;
};
