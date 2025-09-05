import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async (message, { rejectWithValue }) => {
    try {
      const response = await axios.post('http://127.0.0.1:8088/sendmessage', {
        message: message
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    messages: [
      {
        id: 1,
        type: 'assistant',
        content: '你好！我是你的智能助手，有什么可以帮助你的吗？',
        timestamp: new Date().toISOString()
      }
    ],
    isLoading: false,
    error: null,
    currentInput: ''
  },
  reducers: {
    addMessage: (state, action) => {
      const newMessage = {
        id: Date.now(),
        type: action.payload.type,
        content: action.payload.content,
        timestamp: new Date().toISOString()
      };
      state.messages.push(newMessage);
    },
    setCurrentInput: (state, action) => {
      state.currentInput = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearChat: (state) => {
      state.messages = [
        {
          id: 1,
          type: 'assistant',
          content: '你好！我是你的智能助手，有什么可以帮助你的吗？',
          timestamp: new Date().toISOString()
        }
      ];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        const assistantMessage = {
          id: Date.now(),
          type: 'assistant',
          content: action.payload.response || action.payload.message || '收到回复',
          timestamp: new Date().toISOString()
        };
        state.messages.push(assistantMessage);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        const errorMessage = {
          id: Date.now(),
          type: 'assistant',
          content: '抱歉，我遇到了一些问题，请稍后再试。',
          timestamp: new Date().toISOString()
        };
        state.messages.push(errorMessage);
      });
  }
});

export const { addMessage, setCurrentInput, clearError, clearChat } = chatSlice.actions;
export default chatSlice.reducer;