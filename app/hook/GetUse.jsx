import axios from "axios";
import { useEffect, useState, useCallback } from "react";

function GetUse(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ma'lumotni olish funksiyasini alohida yozamiz
  const getData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://192.168.0.193:4000/api-docs/${url}`);
      setData(res.data);
    } catch (err) {
      console.error("Xatolik yuz berdi:", err);
    } finally {
      setLoading(false);
    }
  }, [url]);

  // Sahifa yuklanganda ishga tushadi
  useEffect(() => {
    if (url) getData();
  }, [url, getData]);

  // data va loading bilan birga qayta yuklash (refetch) funksiyasini ham qaytaramiz
  return { data, loading, refetch: getData };
}

export default GetUse;