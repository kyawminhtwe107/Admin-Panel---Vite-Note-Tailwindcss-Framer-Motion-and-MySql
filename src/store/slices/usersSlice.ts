import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "@/lib/api";

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  created_at?: string;
  roleIds: string[];
};

type SliceState = {
  items: UserRecord[];
  loading: boolean;
};

const initialState: SliceState = {
  items: [],
  loading: false
};

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const response = await api.get("/users");
  return response.data.data as UserRecord[];
});

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
      });
  }
});

export default usersSlice.reducer;
