import React, { useState } from 'react';

const Input = ({ searchInput, handleInput }) => {
  return (
    <div>
      <label>Search: </label>
      <input
        type="text"
        placeholder="Search here..."
        value={searchInput}
        onChange={handleInput}
      />
    </div>
  );
};

export default Input;
