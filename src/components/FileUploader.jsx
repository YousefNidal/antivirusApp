import React from 'react';
import { useDispatch } from 'react-redux';
import { scanFileAsync } from '../features/scan/scanSlice';
import './FileUploader.css';

const FileUploader = () => {
  const dispatch = useDispatch();

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      dispatch(scanFileAsync(file));
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      dispatch(scanFileAsync(file));
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  return (
    <div 
      className="file-uploader"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input
        type="file"
        id="file-input"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      <label htmlFor="file-input" className="upload-label">
        <div className="upload-content">
          <span className="upload-icon">📁</span>
          <h3>Перетащите файл сюда или нажмите для выбора</h3>
          <p>Поддерживаются все типы файлов</p>
        </div>
      </label>
    </div>
  );
};

export default FileUploader;