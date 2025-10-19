"use client";

import clsx from "clsx";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function TextField({ label, error, className, ...rest }: Props) {
  return (
    <label className="block space-y-1">
      {label && <span className="text-sm text-neutral-600">{label}</span>}
      <input
        {...rest}
        className={clsx(
          "w-full rounded-md border border-neutral-200 bg-white px-3 py-2 outline-none text-black",
          "focus:border-black",
          error && "border-red-500",
          className
        )}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}
