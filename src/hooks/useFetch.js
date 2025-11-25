import { useState, useEffect } from 'react';
import datas from '../data';
const useFetch = (URL, searchInput) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const Fetch = async () => {
    try {
      setLoading(true);
      // const data = await fetch(URL);
      // const actualData = await json(data);
      setData(datas?.product);
    } catch (err) {
      console.err('Error:', err.message);
      setErr(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Fetch();
  }, []);

  return {
    data,
    loading,
    err,
  };
};

export default useFetch;
