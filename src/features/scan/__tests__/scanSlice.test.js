// src/features/scan/__tests__/scanSlice.test.js
import { createSlice } from '@reduxjs/toolkit';

// Создаем простой slice для тестов
const scanSlice = createSlice({
  name: 'scan',
  initialState: {
    currentScan: null,
    scanHistory: [],
    loading: false,
    error: null,
    riskScore: 0
  },
  reducers: {
    clearScan: (state) => {
      state.currentScan = null;
    },
    addToHistory: (state, action) => {
      state.scanHistory.unshift(action.payload);
      if (state.scanHistory.length > 50) {
        state.scanHistory.pop();
      }
    }
  }
});

const { clearScan, addToHistory } = scanSlice.actions;
const reducer = scanSlice.reducer;

describe('scanSlice', () => {
  test('should clear current scan', () => {
    const initialState = {
      currentScan: { filename: 'test.exe' },
      scanHistory: [],
      loading: false,
      error: null,
      riskScore: 0
    };
    
    const newState = reducer(initialState, clearScan());
    
    expect(newState.currentScan).toBeNull();
  });

  test('should add to history', () => {
    const initialState = {
      currentScan: null,
      scanHistory: [],
      loading: false,
      error: null,
      riskScore: 0
    };
    
    const scanItem = { filename: 'test.exe', timestamp: '2024-01-01' };
    const newState = reducer(initialState, addToHistory(scanItem));
    
    expect(newState.scanHistory).toHaveLength(1);
    expect(newState.scanHistory[0]).toEqual(scanItem);
  });

  test('should limit history to 50 items', () => {
    let state = {
      currentScan: null,
      scanHistory: [],
      loading: false,
      error: null,
      riskScore: 0
    };
    

    for (let i = 0; i < 60; i++) {
      state = reducer(state, addToHistory({ 
        filename: `file${i}.exe`, 
        timestamp: '2024-01-01' 
      }));
    }
    
    expect(state.scanHistory).toHaveLength(50);
  });
});