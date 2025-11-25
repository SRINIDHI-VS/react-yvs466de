import React from 'react';
const AutocompleteData = ({ data, loading, err }) => {
  return (
    <div>
      {loading ? (
        <div></div>
      ) : err ? (
        <div>{err}</div>
      ) : data.length > 0 ? (
        <div>
          {data?.map((product) => (
            <div>{product}</div>
          ))}
        </div>
      ) : (
        <div>No Data Found</div>
      )}
    </div>
  );
};

export default AutocompleteData;
