import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex max-w-full items-center justify-center gap-2 rounded-md text-center",
    "select-none transition-colors motion-reduce:transition-none [&_svg]:shrink-0",
    "disabled:bg-cloud disabled:text-slate aria-disabled:bg-cloud aria-disabled:text-slate",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground enabled:hover:bg-action-hover",
        secondary: "bg-secondary text-secondary-foreground enabled:hover:bg-cloud",
        outline: "border bg-background text-foreground enabled:hover:border-primary enabled:hover:text-primary",
        ghost: "text-slate enabled:hover:bg-muted enabled:hover:text-primary",
        link: "text-primary underline-offset-4 enabled:hover:underline",
        success: "bg-success-surface text-success",
        destructive: "bg-error-surface text-destructive enabled:hover:underline",
      },
      size: {
        default: "type-label min-h-12 px-4 py-2",
        sm: "type-label-sm min-h-11 px-4 py-2",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string };

function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      type="button"
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
