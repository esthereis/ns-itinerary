import { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: string | ReactNode;
  isWhiteButton?: boolean;
  handleOnClick?: () => void;
  size?: "default" | "small";
  icon?: boolean;
};

export default function Button({
  type = "button",
  children,
  isWhiteButton = false,
  size,
  icon = false,
  handleOnClick,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${styles.button} ${size === "default" ? styles["button-default"] : styles["button-small"]} ${icon && styles["button-icon"]}`}
      onClick={() => handleOnClick?.()}
      data-style={isWhiteButton}
      {...props}
    >
      {children}
    </button>
  );
}
