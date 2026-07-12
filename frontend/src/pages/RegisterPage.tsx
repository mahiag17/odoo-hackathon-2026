import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { api } from "../services/api";
import { toast } from "sonner";

const registerSchema = z.object({
  firstName: z.string().min(2, { message: "First name is required" }),
  lastName: z.string().min(2, { message: "Last name is required" }),
  email: z.string().email({ message: "Enter a valid email" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
  role: z.enum(["FLEET_MANAGER", "DISPATCHER", "SAFETY_OFFICER", "FINANCIAL_ANALYST"]),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await api.post("/auth/register", values);
      toast.success("Registration successful. Please sign in.");
      navigate("/login");
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Registration failed");
    }
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-2xl font-semibold text-slate-100">Create an account</h1>
        <p className="mt-2 text-sm text-slate-400">Register a new TransitOps user.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2 text-sm text-slate-200">
              <span>First name</span>
              <Input {...register("firstName")} />
              {formState.errors.firstName ? <span className="text-sm text-rose-300">{formState.errors.firstName.message}</span> : null}
            </label>
            <label className="block space-y-2 text-sm text-slate-200">
              <span>Last name</span>
              <Input {...register("lastName")} />
              {formState.errors.lastName ? <span className="text-sm text-rose-300">{formState.errors.lastName.message}</span> : null}
            </label>
          </div>

          <label className="block space-y-2 text-sm text-slate-200">
            <span>Email</span>
            <Input type="email" {...register("email")} />
            {formState.errors.email ? <span className="text-sm text-rose-300">{formState.errors.email.message}</span> : null}
          </label>

          <label className="block space-y-2 text-sm text-slate-200">
            <span>Password</span>
            <Input type="password" {...register("password")} />
            {formState.errors.password ? <span className="text-sm text-rose-300">{formState.errors.password.message}</span> : null}
          </label>

          <label className="block space-y-2 text-sm text-slate-200">
            <span>Role</span>
            <select {...register("role")} className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
              <option value="FLEET_MANAGER">Fleet Manager</option>
              <option value="DISPATCHER">Dispatcher</option>
              <option value="SAFETY_OFFICER">Safety Officer</option>
              <option value="FINANCIAL_ANALYST">Financial Analyst</option>
            </select>
            {formState.errors.role ? <span className="text-sm text-rose-300">{formState.errors.role.message}</span> : null}
          </label>

          <Button type="submit" className="w-full">
            Register
          </Button>
        </form>
      </div>
    </div>
  );
}
