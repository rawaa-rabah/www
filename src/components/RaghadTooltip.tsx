//import "./raghad-tooltip.css";
//import "../style/raghad-tooltip.css";
import "../styles/raghad-tooltip.css";



export default function RaghadTooltip({ text, children }) {
  return (
    <div className="raghad-tooltip-wrap">
      {children}
      <span className="raghad-tooltip">{text}</span>
    </div>
  );
}