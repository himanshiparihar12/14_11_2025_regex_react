import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Api() {
  const [data, setData] = useState([]); // ✅ make it an array
  const [toggle, setToggle] = useState(true);

  useEffect(() => {
    fetchData();
  }, [toggle]);

  const fetchData = async () => {
    const result = await axios.get('https://fakestoreapi.com/products');
    console.log(">>>>>>", result.data);
    setData(result.data);
  };

  const stateChange = () => {
    setToggle(!toggle);
  };

  console.log(">>>>>", toggle);

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={stateChange}>Toggle</button>
      <h2>Product List:</h2>

    
      {data.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {data.map((item) => (
            <div
              key={item.id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '10px',
                padding: '10px',
                textAlign: 'center',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '100px', height: '100px', objectFit: 'contain' }}
              />
              <h4>{item.title}</h4>
              <p>${item.price}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>Loading data...</p>
      )}
    </div>
  );
}

export default Api;
