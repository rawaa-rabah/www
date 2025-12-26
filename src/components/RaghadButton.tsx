//import "./raghad-button.css";
//import "../style/raghad-button.css";
import "../styles/raghad-button.css";


type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg" | "icon";
};

export default function RaghadButton({
  variant = "default",
  size = "md",
  className = "",
  ...props
}: Props) {
  return (
    <button
      className={`raghad-btn ${variant} ${size} ${className}`}
      {...props}
    />
  );
}