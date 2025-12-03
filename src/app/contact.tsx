import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { CustomContainer } from "@/shared/layout/container";
import type { ContactFormData } from "@/shared/types/form";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="bg-[#F9F5FF] py-16 h-screen">
      <CustomContainer variant="containerXS" className="mx-auto">
        <div className="flex flex-col items-center gap-10 text-center">
          <div className="flex flex-col gap-4">
            <p className="text-2xl md:text-3xl font-semibold text-[#101828]">
              Contact Us
            </p>
            <p className="text-[#667085] max-w-[600px]">
              We'd love to hear from you! Whether you have feedback, ideas, or
              just want to say hello — reach out anytime.
            </p>
          </div>

          {submitted ? (
            <p className="text-green-500 font-semibold text-lg">
              Thank you for reaching out! We'll get back to you soon.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white p-8 rounded-xl shadow-md w-full max-w-[400px] flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1">
                <Controller
                  name="name"
                  control={control}
                  rules={{ required: "Name is required" }}
                  render={({ field }) => (
                    <input
                      {...field}
                      placeholder="Your name"
                      className={`border rounded-md px-3 py-2 focus:outline-none ${
                        errors.name ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                  )}
                />
                {errors.name && (
                  <span className="text-red-400 text-sm">
                    {errors.name.message}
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
                      message: "Invalid email address",
                    },
                  }}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="email"
                      placeholder="Your email"
                      className={`border rounded-md px-3 py-2 focus:outline-none ${
                        errors.email ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                  )}
                />
                {errors.email && (
                  <span className="text-red-400 text-sm">
                    {errors.email.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <Controller
                  name="message"
                  control={control}
                  rules={{ required: "Message is required" }}
                  render={({ field }) => (
                    <textarea
                      {...field}
                      placeholder="Your message"
                      className={`border rounded-md px-3 py-2 focus:outline-none resize-none ${
                        errors.message ? "border-red-400" : "border-gray-200"
                      }`}
                      rows={4}
                    />
                  )}
                />
                {errors.message && (
                  <span className="text-red-400 text-sm">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="bg-[#F3EBFF] text-[#6941C6] font-medium rounded-xl text-sm px-6 py-2 mt-2 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </CustomContainer>
    </div>
  );
};

export default Contact;
