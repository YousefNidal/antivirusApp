import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import './ScanHistory.css';

const ScanHistory = () => {
  const { scanHistory } = useSelector(state => state.scan);
  const [selectedScan, setSelectedScan] = useState(null);
  const [showFileInfo, setShowFileInfo] = useState(false);
  
 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  

  const totalPages = Math.ceil(scanHistory.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentHistory = scanHistory.slice(startIndex, endIndex);
  

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };
  
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  
  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5; 
    
    if (totalPages <= maxVisiblePages) {
      
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      
      if (currentPage <= 3) {
        
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };

  
  useEffect(() => {
    setCurrentPage(1);
  }, [scanHistory.length]);

  const getThreatLevelColor = (level) => {
    switch (level) {
      case 'malicious': return '#ff4444';
      case 'high': return '#ff6b35';
      case 'medium': return '#ffa726';
      case 'low': return '#ffca28';
      case 'clean': return '#4caf50';
      default: return '#757575';
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('ru-RU');
  };

  const handleScanClick = (scan) => {
    setSelectedScan(scan);
    setShowFileInfo(true);
  };

  const handleClosePopup = () => {
    setShowFileInfo(false);
    setSelectedScan(null);
  };

  const handlePopupClick = (e) => {
    e.stopPropagation();
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showFileInfo) {
        handleClosePopup();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showFileInfo]);

  if (scanHistory.length === 0) {
    return (
      <div className="scan-history">
        <h3>История сканирований</h3>
        <p className="empty-history">История сканирований пуста</p>
      </div>
    );
  }

  return (
    <>
      <div className="scan-history">
        <h3>История сканирований</h3>
        
        {/* Информация о пагинации */}
        <div className="pagination-info">
          <span>
            Показано {startIndex + 1}-{Math.min(endIndex, scanHistory.length)} из {scanHistory.length} записей
          </span>
          <span className="pagination-page-info">
            Страница {currentPage} из {totalPages}
          </span>
        </div>
        
        <div className="history-list">
          {currentHistory.map((scan, index) => (
            <div 
              key={startIndex + index} 
              className={`history-item ${scan.threatLevel}`}
              onClick={() => handleScanClick(scan)}
            >
              <div className="history-main">
                <span className="history-name">
                  {scan.filename || scan.url}
                </span>
                <div 
                  className="history-threat-level"
                  style={{ backgroundColor: getThreatLevelColor(scan.threatLevel) }}
                >
                  {scan.threatLevel}
                </div>
              </div>
              <div className="history-details">
                <span className="history-date">{formatDate(scan.timestamp)}</span>
                <span className="history-type">{scan.type === 'file' ? 'Файл' : 'URL'}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Пагинация */}
        {totalPages > 1 && (
          <div className="pagination-controls">
            <button 
              className="pagination-btn prev-btn"
              onClick={goToPrevPage}
              disabled={currentPage === 1}
            >
              ← Назад
            </button>
            
            <div className="page-numbers">
              {getPageNumbers().map((pageNumber, index) => (
                pageNumber === '...' ? (
                  <span key={`ellipsis-${index}`} className="page-ellipsis">...</span>
                ) : (
                  <button
                    key={pageNumber}
                    className={`page-number ${currentPage === pageNumber ? 'active' : ''}`}
                    onClick={() => goToPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                )
              ))}
            </div>
            
            <button 
              className="pagination-btn next-btn"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
            >
              Вперед →
            </button>
          </div>
        )}
      </div>

      {/* Popup Overlay */}
      {showFileInfo && selectedScan && (
        <div className="popup-overlay" onClick={handleClosePopup}>
          <div className="file-info-popup" onClick={handlePopupClick}>
            <div className="popup-header">
              <h3>Детали сканирования</h3>
              <button className="popup-close-btn" onClick={handleClosePopup}>
                ×
              </button>
            </div>
            
            <div className="popup-content">
              <div className="info-section">
                <h4>Основная информация</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Тип:</span>
                    <span className="info-value">{selectedScan.type === 'file' ? 'Файл' : 'URL'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Имя файла:</span>
                    <span className="info-value">{selectedScan.filename || 'Не указано'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">URL:</span>
                    <span className="info-value">{selectedScan.url || 'Не указан'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Размер:</span>
                    <span className="info-value">{selectedScan.size || 'Не указан'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Уровень угрозы:</span>
                    <span 
                      className="info-value threat-level-badge"
                      style={{ backgroundColor: getThreatLevelColor(selectedScan.threatLevel) }}
                    >
                      {selectedScan.threatLevel}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Дата сканирования:</span>
                    <span className="info-value">{formatDate(selectedScan.timestamp)}</span>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <h4>Хеш-суммы</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">MD5:</span>
                    <span className="info-value hash-value">{selectedScan.hashes?.md5 || 'Не доступно'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">SHA1:</span>
                    <span className="info-value hash-value">{selectedScan.hashes?.sha1 || 'Не доступно'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">SHA256:</span>
                    <span className="info-value hash-value">{selectedScan.hashes?.sha256 || 'Не доступно'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ScanHistory;