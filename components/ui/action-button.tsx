import Link from "next/link";
import { type ReactNode } from "react";

interface ActionButtonBaseProps {
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  variant?: "solid" | "outline";
  className?: string;
}

interface ActionButtonLinkProps extends ActionButtonBaseProps {
  href: string;
  target?: "_blank" | "_self";
  rel?: string;
  download?: boolean;
  as?: "link";
}

interface ActionButtonButtonProps extends ActionButtonBaseProps {
  href?: never;
  as: "button";
  type?: "submit" | "button";
  disabled?: boolean;
}

export type ActionButtonProps = ActionButtonLinkProps | ActionButtonButtonProps;

const BASE =
  "inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm tracking-[0.15em] uppercase font-medium transition-all duration-500";

const VARIANTS = {
  solid:
    "bg-foreground border border-foreground text-background hover:bg-foreground/80 hover:border-foreground/80",
  outline:
    "border border-foreground/20 text-foreground/70 hover:text-foreground hover:border-foreground/50",
};

export function ActionButton(props: ActionButtonProps) {
  const {
    children,
    icon,
    iconPosition = "start",
    variant = "outline",
    className = "",
  } = props;
  const combinedClassName = `${BASE} ${VARIANTS[variant]} ${className}`;
  const content = (
    <>
      {icon && iconPosition === "start" && icon}
      {children}
      {icon && iconPosition === "end" && icon}
    </>
  );

  if (props.as === "button") {
    return (
      <button
        type={props.type ?? "submit"}
        disabled={props.disabled}
        className={`${combinedClassName} disabled:opacity-60 disabled:pointer-events-none`}
      >
        {content}
      </button>
    );
  }

  const { href, target, rel, download } = props;
  if (download)
    return (
      <a href={href} download className={combinedClassName}>
        {content}
      </a>
    );

  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={combinedClassName}
    >
      {content}
    </Link>
  );
}
