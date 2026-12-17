import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "type-caption inline-flex min-h-7 w-fit max-w-full items-center gap-2 rounded-md px-2 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-selected text-primary",
        secondary: "bg-muted text-muted-foreground",
        outline: "border text-foreground",
        success: "bg-success-surface text-success",
        destructive: "bg-error-surface text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      { className: cn(badgeVariants({ variant }), className) },
      props,
    ),
    render,
    state: { slot: "badge", variant },
  });
}

export { Badge, badgeVariants };
