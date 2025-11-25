import React, { useState, useEffect } from 'react';
import './style.css';
import Input from './Components/Input';
import AutocompleteData from './Components/AutocompleteData';
import useFetch from './hooks/useFetch';

export default function App() {
  const [searchInput, setSearchInput] = useState('');
  const { data, loading, err } = useFetch(URL, searchInput);
  const [suggestion, setSuggestion] = useState(data);

  useEffect(() => {
    setSuggestion(data);
  }, [data]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const result = data.filter((product) =>
        product.toLowerCase().includes(searchInput.toLowerCase())
      );
      setSuggestion(result);
    }, 600);

    return () => clearTimeout(timer);
  }, [searchInput, data]);

  const handleInput = (e) => {
    setSearchInput(e.target.value);
  };

  return (
    <div>
      <h1>Task</h1>
      <div>
        <Input searchInput={searchInput} handleInput={handleInput} />
      </div>
      <div>
        <AutocompleteData
          data={suggestion}
          loading={loading}
          err={err}
          searchInput={searchInput}
        />
      </div>
    </div>
  );
}
