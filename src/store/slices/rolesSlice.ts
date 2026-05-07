import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "@/lib/api";

export type RoleRecord = {
  id: string;
  name: string;
  display_name: string;
  description: string;
  permissionIds: string[];
};

type SliceState = {
  items: RoleRecord[];
  loading: boolean;
};

const initialState: SliceState = {
  items: [],
  loading: false
};

export const fetchRoles = createAsyncThunk("roles/fetch", async () => {
  const response = await api.get("/roles");
  return response.data.data as RoleRecord[];
});

const rolesSlice = createSlice({
  name: "roles",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoles.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRoles.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchRoles.rejected, (state) => {
        state.loading = false;
      });
  }
});

export default rolesSlice.reducer;
