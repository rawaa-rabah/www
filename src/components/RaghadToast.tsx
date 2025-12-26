//import "./raghad-toast.css";
//import "../style/raghad-toast.css";
import "../styles/raghad-toast.css";


type Props = {
  message: string;
  show: boolean;
  onClose: () => void;
};

export default function RaghadToast({ message, show, onClose }: Props) {
  if (!show) return null;

  return (
    <div className="raghad-toast">
      {message}
      <button onClick={onClose}>✕</button>
    </div>
  );
}