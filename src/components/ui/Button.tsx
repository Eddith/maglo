"use client";

import clsx from "clsx";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
};

export default function Button({
  variant = "primary",
  className,
  ...rest
}: Props) {
  const styles = {
    primary: "bg-[#C9FF47] text-[#141414] hover:opacity-90",
    outline: "border border-neutral-300 hover:border-black",
    ghost: "hover:bg-neutral-100",
  }[variant];
  return (
    <button
      {...rest}
      className={clsx("h-10 rounded-md px-4 font-medium", styles, className)}
    />
  );
}
