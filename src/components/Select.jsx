import { useMemo } from "react";
import "./Select.css";

const Select = ({ label, propDisplay, propMinWidth }) => {
  const labelStyle = useMemo(() => {
    return {
      display: propDisplay,
      minWidth: propMinWidth,
    };
  }, [propDisplay, propMinWidth]);

  return (
    <div className="wrapper-text-field-parent">
      <div className="wrapper-text-field">
        <img
          className="text-field-icon"
          type="text"
          alt=""
          src="/text-field.svg"
        />
      </div>
      <div className="label13" style={labelStyle}>
        {label}
      </div>
    </div>
  );
};

export default Select;
