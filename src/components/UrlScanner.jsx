import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { scanUrlAsync } from '../features/scan/scanSlice';
import './UrlScanner.css';

const UrlScanner = () => {
  const [url, setUrl] = useState('');
  const dispatch = useDispatch();

  const handleScan = () => {
    if (url.trim()) {
      dispatch(scanUrlAsync(url.trim()));
      setUrl('');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleScan();
    }
  };

  return (
    <div className="url-scanner">
      <h3>Проверка URL</h3>
      <div className="url-input-container">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Введите URL для проверки..."
          className="url-input"
        />
        <button onClick={handleScan} className="scan-button">
          Сканировать
        </button>
      </div>
    </div>
  );
};

export default UrlScanner;