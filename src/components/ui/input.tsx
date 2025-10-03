import * as React from "react";
import {
  FieldValues,
  UseFormReturn,
  Path,
  PathValue,
  get,
} from "react-hook-form";
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";
import { cn } from "@/lib/utils";

export interface InputProps<T extends FieldValues>
  extends React.ComponentProps<"input"> {
  errorMessage?: string;
  formHandler?: UseFormReturn<T>;
  name?: Path<T>;
}

const InputWithRef = React.forwardRef(
  <T extends FieldValues>(
    {
      className,
      type,
      value: propValue,
      name,
      onChange,
      errorMessage,
      formHandler: form,
      ...props
    }: InputProps<T>,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
  
    const formValue = name ? form?.watch(name) : undefined;
    const formError = name
      ? get(form?.formState?.errors, name)?.message
      : undefined;

    const value =
      (propValue as string | undefined) ?? (formValue as string | undefined);
    const hasError = Boolean(errorMessage) || Boolean(formError);

    const inputType =
      type === "password" ? (showPassword ? "text" : "password") : type;

    return (
      <div className="w-full relative">
        <input
          type={inputType}
          className={cn(
            "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            className
          )}
          ref={ref}
          name={name}
          value={value}
          onChange={(e) => {
            const formattedValue = e.target.value;
            if (onChange) return onChange(e);
            if (name)
              form?.setValue?.(name, formattedValue as PathValue<T, Path<T>>);
          }}
          {...props}
        />
        {type === "password" && (
          <button
            type="button"
            className="text-sm absolute top-1/2 -translate-y-1/2 right-3"
            onClick={() => setShowPassword(!showPassword)}
            data-testid="password-toggle-button"
          >
            {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
          </button>
        )}
        {hasError && (
          <small className="text-red-500 text-xs">
            {errorMessage || formError}
          </small>
        )}
      </div>
    );
  }
)

InputWithRef.displayName = "Input";

const Input = InputWithRef as <T extends FieldValues>(
  props: InputProps<T> & { ref?: React.Ref<HTMLInputElement> }
) => JSX.Element;

export { Input };
