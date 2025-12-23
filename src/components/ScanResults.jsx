import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearScan, getRiskScore } from '../features/scan/scanSlice';
import './ScanResults.css';

const ScanResults = () => {
  const { currentScan, loading, riskScore } = useSelector(state => state.scan);
  const dispatch = useDispatch();

  if (loading) {
    return (
      <div className="scan-results loading">
        <div className="spinner"></div>
        <p>Сканирование...</p>
      </div>
    );
  }

  if (!currentScan) {
    return null;
  }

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

  const getThreatLevelText = (level) => {
    const levels = {
      'malicious': 'ВРЕДОНОСНЫЙ',
      'high': 'ВЫСОКИЙ РИСК',
      'medium': 'СРЕДНИЙ РИСК',
      'low': 'НИЗКИЙ РИСК',
      'clean': 'БЕЗОПАСНО'
    };
    return levels[level] || level;
  };

  const handleClear = () => {
      dispatch(clearScan())

  };



  return (
    <div className="scan-results">
      <div className="results-header">
        <h3>Результаты сканирования</h3>
        <button onClick={handleClear} className="clear-button">×</button>
      </div>
      
      <div className="result-card">
        <div className="file-info">
          <h4>
            {currentScan.filename || currentScan.url}
          </h4>
          <div 
            className="threat-level"
            style={{ backgroundColor: getThreatLevelColor(currentScan.threatLevel) }}
          >
            {getThreatLevelText(currentScan.threatLevel)}
          </div>
        </div>

        <div className="risk-score">
          <div className={`score-circle`} style={{background: riskScore == 100 ? getThreatLevelColor("malicious"): riskScore >= 50? getThreatLevelColor("high"): riskScore >= 20? getThreatLevelColor("low") : getThreatLevelColor("clean") }}>
            <span>{currentScan.riskScore || 0}</span>
          </div>
          <p>Общий риск</p>
        </div>

        <div className="threats-list">
          <h5>Обнаруженные угрозы:</h5>
          <ul>
            {currentScan.threats.map((threat, index) => (
              <li key={index}>{threat}</li>
            ))}
          </ul>
        </div>

        {currentScan.hashes && (
          <div className="file-details">
            <h5>Детали файла:</h5>
            <div className="detail-grid">
              <div className="detail-item">
                <span>Размер:</span>
                <span>{(currentScan.size / 1024).toFixed(2)} KB</span>
              </div>
              <div className="detail-item">
                <span>Тип:</span>
                <span>{currentScan.type || 'Неизвестно'}</span>
              </div>
              <div className="detail-item">
                <span>MD5:</span>
                <span className="hash">{currentScan.hashes.md5}</span>
              </div>
              <div className="detail-item">
                <span>SHA1:</span>
                <span className="hash">{currentScan.hashes.sha1}</span>
              </div>
              <div className="detail-item">
                <span>SHA256:</span>
                <span className="hash">{currentScan.hashes.sha256}</span>
              </div>
              <div className="detail-item">
                <span>Сигнатура:</span>
                <span>{currentScan.signatureMatch}</span>
              </div>
            </div>
          </div>
        )}

        {currentScan.contentAnalysis && currentScan.contentAnalysis.suspiciousPatterns.length > 0 && (
          <div className="content-analysis">
            <h5>Анализ содержимого:</h5>
            <div className="patterns-list">
              {currentScan.contentAnalysis.suspiciousPatterns.map((pattern, index) => (
                <div key={index} className="pattern-item">
                  <span className="pattern-desc">{pattern.description}</span>
                  <span className="pattern-matches">Найдено: {pattern.matches}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanResults;