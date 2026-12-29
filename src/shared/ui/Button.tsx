import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type TVariant = "primary" | "secondary" | "quiet";
type TSize = "sm" | "md" | "lg";

const classNames = (
  variant: TVariant,
  size: TSize,
  ...extra: (string | undefined)[]
) =>
  [
    variant !== "secondary" && styles[variant],
    size !== "md" && styles[size],
    ...extra,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TVariant;
  size?: TSize;
}

export const Button = ({
  variant = "secondary",
  size = "md",
  type = "button",
  className,
  ...rest
}: Props) => (
  <button
    type={type}
    className={classNames(variant, size, className)}
    {...rest}
  />
);

interface ILinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: TVariant;
  size?: TSize;
  /** 새 탭으로 여는 바깥 주소 */
  external?: boolean;
}

/** 단추 모양의 링크. 이동은 링크, 동작은 Button을 쓴다. */
export const ButtonLink = ({
  href,
  variant = "secondary",
  size = "md",
  external = false,
  className,
  ...rest
}: ILinkProps) => {
  const classes = classNames(variant, size, "button-link", className);
  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      />
    );
  }
  return <Link href={href} className={classes} {...rest} />;
};
