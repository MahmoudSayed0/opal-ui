import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding button-sm whitespace-nowrap transition-[transform,background-color,color,border-color] duration-300 ease-soft outline-none select-none cursor-pointer focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-pill text-on-pill hover:bg-[color-mix(in_srgb,var(--op-pill)_84%,var(--op-primary))]",
        outline:
          "bg-glass-2 text-ink shadow-[inset_0_0_0_1px_var(--op-line-2)] hover:bg-glass-3 aria-expanded:bg-glass-3",
        secondary: "well text-ink hover:bg-glass-3",
        ghost: "text-muted-foreground hover:bg-well hover:text-ink aria-expanded:bg-well",
        destructive: "bg-danger-soft text-danger hover:bg-[color-mix(in_srgb,var(--op-down-soft)_70%,var(--op-down))] hover:text-white",
        link: "text-accent-foreground underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-2 px-4",
        xs: "h-7 gap-1 px-2.5 button-xsm [&_svg:not([class*='size-'])]:size-3",
        sm: "h-[34px] gap-1.5 px-[13px] button-xsm [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-5 button-md",
        icon: "size-10",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
