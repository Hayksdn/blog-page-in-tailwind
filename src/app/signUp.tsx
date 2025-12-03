import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CustomContainer } from "@/shared/layout/container";
import type { SignupFormData } from "@/shared/types/form";

const Signup = () => {
  const [emailTaken, setEmailTaken] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignupFormData>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  const onSubmit = (data: SignupFormData) => {
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const emailExists = existingUsers.some(
      (user: SignupFormData) => user.email === data.email
    );
    if (emailExists) {
      setEmailTaken(true);
      return;
    }
    existingUsers.push(data);
    setEmailTaken(false);

    localStorage.setItem("users", JSON.stringify(existingUsers));
    navigate("/login");
    reset();
  };

  return (
    <div className="bg-[#F9F5FF] py-16 h-screen">
      <CustomContainer variant="containerXS" className="mx-auto">
        <div className="flex flex-col items-center gap-10 text-center">
          {/* Header */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-[#101828]">
              Create an Account
            </h2>
            <p className="text-[#667085] max-w-[600px]">
              Sign up to unlock features and get a personalized experience.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white p-8 rounded-xl shadow-md w-full max-w-[400px] flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1">
              <Controller
                name="username"
                control={control}
                rules={{ required: "Username is required" }}
                render={({ field }) => (
                  <input
                    {...field}
                    placeholder="Username"
                    className={`border rounded-md px-3 py-2 focus:outline-none ${
                      errors.username ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                )}
              />
              {errors.username && (
                <span className="text-red-400 text-sm">
                  {errors.username.message}
                </span>
              )}
            </div>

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
                      errors.email || emailTaken
                        ? "border-red-400"
                        : "border-gray-200"
                    }`}
                    onChange={(e) => {
                      field.onChange(e);
                      if (emailTaken) setEmailTaken(false);
                    }}
                  />
                )}
              />
              {errors.email && (
                <span className="text-red-400 text-sm">
                  {errors.email.message}
                </span>
              )}
              {emailTaken && (
                <span className="text-red-400 text-sm">
                  This email is already registered.
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Controller
                name="password"
                control={control}
                rules={{
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    type="password"
                    placeholder="Password"
                    className={`border rounded-md px-3 py-2 focus:outline-none ${
                      errors.password ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                )}
              />
              {errors.password && (
                <span className="text-red-400 text-sm">
                  {errors.password.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="bg-[#F3EBFF] text-[#6941C6] font-medium rounded-xl text-sm px-6 py-2 mt-2 cursor-pointer"
            >
              Sign Up
            </button>
          </form>
        </div>
      </CustomContainer>
    </div>
  );
};

export default Signup;
