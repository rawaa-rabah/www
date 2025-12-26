import React, { useState, useEffect } from "react";
//import "./SimpleToaster.css";
//import "../style/simpleToaster.css";
import "../styles/SimpleToaster.css";



const SimpleToaster = ({ message, show, duration = 3000, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className="simple-toaster">
      {message}
    </div>
  );
};

export default SimpleToaster;
