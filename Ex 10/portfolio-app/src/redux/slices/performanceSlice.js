import { createSlice } from '@reduxjs/toolkit';

const performanceSlice = createSlice({
  name: 'performance',
  initialState: {
    // { [componentName]: { mountedAt, renderMs, updateCount } }
    timings: {},
  },
  reducers: {
    recordMount: (state, action) => {
      const { name, renderMs, mountedAt } = action.payload;
      state.timings[name] = { mountedAt, renderMs, updateCount: 0 };
    },
    recordUpdate: (state, action) => {
      const { name, renderMs } = action.payload;
      if (state.timings[name]) {
        state.timings[name].renderMs = renderMs;
        state.timings[name].updateCount += 1;
      }
    },
  },
});

export const { recordMount, recordUpdate } = performanceSlice.actions;
export default performanceSlice.reducer;
