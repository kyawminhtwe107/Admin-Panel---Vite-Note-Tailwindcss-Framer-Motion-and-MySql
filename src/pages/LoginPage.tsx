import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { login } from "@/store/slices/authSlice";

export function LoginPage() {
  const dispatch = useAppDispatch();
  const { t } = useLanguage();
  const { token, loading, error } = useAppSelector((state) => state.auth);
  const [email, setEmail] = useState("admin@beczenithplace.com");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    await dispatch(login({ email, password }));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-sand px-6">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-[2rem] border border-ink/10 bg-panel p-8 shadow-panel"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-tide">
          {t("login.access")}
        </p>
        <h1 className="mt-3 font-serif text-4xl text-ink">BEC Zenith Place</h1>
        <p className="mt-3 text-sm leading-7 text-ink/68">
          {t("login.description")}
        </p>
        <div className="mt-6 grid gap-4">
          <label className="grid gap-2 text-sm font-medium text-ink">
            {t("login.email")}
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 rounded-2xl border border-ink/10 bg-transparent px-4 outline-none placeholder:text-ink/35 focus:border-tide"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-ink">
            {t("login.password")}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-11 w-full rounded-2xl border border-ink/10 bg-transparent px-4 pr-12 outline-none placeholder:text-ink/35 focus:border-tide"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink/55 transition hover:text-ink"
                aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>
        </div>
        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-tide"
        >
          {loading ? t("login.submitting") : t("login.submit")}
        </button>
      </form>
    </div>
  );
}
