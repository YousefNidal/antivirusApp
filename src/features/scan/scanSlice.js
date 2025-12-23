// src/features/scan/scanSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { scanFile, scanUrl } from '../../services/antivirusService';

export const scanFileAsync = createAsyncThunk(
  'scan/scanFile',
  async (file, { rejectWithValue }) => {
    try {
      const result = await scanFile(file);
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// export const scanZizo = createAsyncThunk('scan/scanZizo', async () => {
//   const request = await fetch('')
//   const result = await request.json()
//   return result
// })


export const scanUrlAsync = createAsyncThunk(
  'scan/scanUrl',
  async (url, { rejectWithValue }) => {
    try {
      const result = await scanUrl(url);
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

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
    clearError: (state) => {
      state.error = null;
    },
    clearScan: (state) => {
      state.currentScan = null;
    },
    addToHistory: (state, action) => {
      state.scanHistory.unshift(action.payload);
      if (state.scanHistory.length > 50) {
        state.scanHistory.pop();
      }
    },
    getRiskScore: (state) => {
      return state.riskScore;
    }
  },
  extraReducers: (builder) => {
    builder
      // Scan File
      .addCase(scanFileAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(scanFileAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.currentScan = action.payload;
        state.scanHistory.unshift({
          ...action.payload,
          timestamp: new Date().toISOString(),
          type: 'file'
        });
        state.riskScore = action.payload.riskScore;
      })
      .addCase(scanFileAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Scan URL
      .addCase(scanUrlAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(scanUrlAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.currentScan = action.payload;
        state.scanHistory.unshift({
          ...action.payload,
          timestamp: new Date().toISOString(),
          type: 'url'
        });
        state.riskScore = action.payload.riskScore;
      })
      .addCase(scanUrlAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearError, clearScan, addToHistory } = scanSlice.actions;
export default scanSlice.reducer;