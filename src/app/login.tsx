import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CustomContainer } from "@/shared/layout/container";
import { useAuth } from "@/shared/context/user/userContext";
import type { LoginFormData } from "@/shared/types/form";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [invalidEmail, setInvalidEmail] = useState(false);
  const [invalidPassword, setInvalidPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormData) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: LoginFormData) => u.email === data.email);

    if (!user) {
      setInvalidEmail(true);
      setInvalidPassword(false);
      return;
    }

    if (user.password !== data.password) {
      setInvalidPassword(true);
      setInvalidEmail(false);
      return;
    }

    setInvalidEmail(false);
    setInvalidPassword(false);

    login(data);
    navigate("/");
  };

  return (
    <div className="bg-[#F9F5FF] py-16 h-screen">
      <CustomContainer variant="containerXS" className="mx-auto">
        <div className="flex flex-col items-center gap-10 text-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-[#101828]">
              Login
            </h2>
            <p className="text-[#667085] max-w-[600px]">
              Access your account to continue.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white p-8 rounded-xl shadow-md w-full max-w-[400px] flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1">
              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format",
                  },
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    type="email"
                    placeholder="Email"
                    className={`border rounded-md px-3 py-2 focus:outline-none ${
                      errors.email || invalidEmail
                        ? "border-red-400"
                        : "border-gray-200"
                    }`}
                    onChange={(e) => {
                      field.onChange(e);
                      if (invalidEmail) setInvalidEmail(false);
                    }}
                  />
                )}
              />
              {errors.email && (
                <span className="text-red-400 text-sm">
                  {errors.email.message}
                </span>
              )}
              {invalidEmail && (
                <span className="text-red-400 text-sm">
                  No account found with this email.
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Controller
                name="password"
                control={control}
                rules={{ required: "Password is required" }}
                render={({ field }) => (
                  <input
                    {...field}
                    type="password"
                    placeholder="Password"
                    className={`border rounded-md px-3 py-2 focus:outline-none ${
                      errors.password || invalidPassword
                        ? "border-red-400"
                        : "border-gray-200"
                    }`}
                    onChange={(e) => {
                      field.onChange(e);
                      if (invalidPassword) setInvalidPassword(false);
                    }}
                  />
                )}
              />
              {errors.password && (
                <span className="text-red-400 text-sm">
                  {errors.password.message}
                </span>
              )}
              {invalidPassword && (
                <span className="text-red-400 text-sm">
                  Incorrect password.
                </span>
              )}
            </div>

            <button
              type="submit"
              className="bg-[#F3EBFF] text-[#6941C6] font-medium rounded-xl text-sm px-6 py-2 mt-2 cursor-pointer"
            >
              Log In
            </button>
          </form>
        </div>
      </CustomContainer>
    </div>
  );
};

export default Login;
