import React from "react";

type ContainerVariant = "container" | "containerXS" | "containerFull";

interface CustomContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant: ContainerVariant;
  children: React.ReactNode;
}

export const CustomContainer = ({
  variant,
  children,
  className = "",
  ...rest
}: CustomContainerProps) => {
  const maxWidths = {
    container: "max-w-[73.125rem]",
    containerXS: "max-w-[59.375rem]",
    containerFull: "max-w-none",
  };

  return (
    <div
      className={`
        w-full
        px-5 md:px-10
        box-border
        ${maxWidths[variant]}
        ${className}
      `}
      {...rest}
    >
      {children}
    </div>
  );
};
