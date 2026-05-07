import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "@/lib/api";

export type PermissionRecord = {
  id: string;
  name: string;
  display_name: string;
  description: string;
};

type SliceState = {
  items: PermissionRecord[];
  loading: boolean;
};

const initialState: SliceState = {
  items: [],
  loading: false
};

export const fetchPermissions = createAsyncThunk("permissions/fetch", async () => {
  const response = await api.get("/permissions");
  return response.data.data as PermissionRecord[];
});

const permissionsSlice = createSlice({
  name: "permissions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPermissions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPermissions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPermissions.rejected, (state) => {
        state.loading = false;
      });
  }
});

export default permissionsSlice.reducer;
