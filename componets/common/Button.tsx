import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" };

const styles = {
  primary: "bg-primary text-white px-4 py-2 rounded-md shadow-sm hover:brightness-95 focus:ring-2 focus:ring-primary/40",
  ghost: "bg-transparent text-primary px-3 py-1 rounded-md hover:bg-primary/10 focus:ring-2 focus:ring-primary/40"
};

export const Button: React.FC<Props> = ({ variant = "primary", children, ...rest }) => {
  return (
    <button className={styles[variant] + " transition-all"} {...rest}>
      {children}
    </button>
  );
};