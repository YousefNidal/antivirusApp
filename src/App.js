import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import FileUploader from "./components/FileUploader";
import UrlScanner from "./components/UrlScanner";
import ScanResults from "./components/ScanResults";
import ScanHistory from "./components/ScanHistory";

import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <header className="app-header">
          <h1>🛡️ React Antivirus Scanner</h1>
          <p>Мощный сканер файлов и URL для обнаружения угроз</p>
        </header>

        <main className="app-main">
          <div className="scanner-section">
            <FileUploader />
            <UrlScanner />
          </div>

          <div className="results-section">
            <ScanResults />
          </div>

          <div className="history-section">
            <ScanHistory />
          </div>
        </main>

        <footer className="app-footer">
          <p>
            © 2025 React Antivirus by YOUSEF MAHDI. Тестовое приложение для
            демонстрации.
          </p>
        </footer>
      </div>
    </Provider>
  );
}

export default App;
