import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { api } from "../services/api";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email({ message: "Enter a valid email" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const response = await api.post("/auth/login", values);
      localStorage.setItem("transitops_token", response.data.data.token);
      api.defaults.headers.common.Authorization = `Bearer ${response.data.data.token}`;
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Login failed");
    }
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-2xl font-semibold text-slate-100">Sign in to TransitOps</h1>
        <p className="mt-2 text-sm text-slate-400">Access fleet operations, dispatch, and maintenance workflows.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          <label className="block space-y-2 text-sm text-slate-200">
            <span>Email</span>
            <Input type="email" autoComplete="email" {...register("email")} />
            {formState.errors.email ? <span className="text-sm text-rose-300">{formState.errors.email.message}</span> : null}
          </label>

          <label className="block space-y-2 text-sm text-slate-200">
            <span>Password</span>
            <Input type="password" autoComplete="current-password" {...register("password")} />
            {formState.errors.password ? <span className="text-sm text-rose-300">{formState.errors.password.message}</span> : null}
          </label>

          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
}
