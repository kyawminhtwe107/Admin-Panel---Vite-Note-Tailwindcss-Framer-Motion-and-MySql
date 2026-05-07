import { AxiosError } from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "@/lib/api";

type AuthUser = { id: string; name: string; email: string };
type AuthRole = { id: string; name: string; displayName: string };

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  roles: AuthRole[];
  loading: boolean;
  error: string | null;
};

const storedSession = localStorage.getItem("auth_session");
const parsedSession = storedSession
  ? ((JSON.parse(storedSession) as {
      token?: string;
      user?: AuthUser | null;
      roles?: AuthRole[];
    }) ?? null)
  : null;

const initialState: AuthState = {
  token: parsedSession?.token ?? localStorage.getItem("auth_token"),
  user: parsedSession?.user ?? null,
  roles: parsedSession?.roles ?? [],
  loading: false,
  error: null
};

export const login = createAsyncThunk(
  "auth/login",
  async (
    payload: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post("/auth/login", payload);
      return response.data.data as {
        token: string;
        user: AuthUser;
        roles: AuthRole[];
      };
    } catch (error) {
      const message =
        error instanceof AxiosError
          ? (error.response?.data as { error?: string } | undefined)?.error ??
            error.message
          : "Login failed";

      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.roles = [];
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_session");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.roles = action.payload.roles;
        localStorage.setItem("auth_token", action.payload.token);
        localStorage.setItem(
          "auth_session",
          JSON.stringify({
            token: action.payload.token,
            user: action.payload.user,
            roles: action.payload.roles
          })
        );
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error =
          typeof action.payload === "string"
            ? action.payload
            : action.error.message ?? "Login failed";
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
