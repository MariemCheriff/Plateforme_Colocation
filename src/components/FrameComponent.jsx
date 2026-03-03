import { useMemo } from "react";
import "./FrameComponent.css";

const FrameComponent = ({
  twemojinightWithStars,
  coucheTard,
  propMinWidth,
  propBackgroundColor,
  propBackgroundColor1,
  propMinWidth1,
}) => {
  const adjacencyMatrixStyle = useMemo(() => {
    return {
      minWidth: propMinWidth,
    };
  }, [propMinWidth]);

  const shortestPathTreeStyle = useMemo(() => {
    return {
      backgroundColor: propBackgroundColor,
    };
  }, [propBackgroundColor]);

  const rectangleDivStyle = useMemo(() => {
    return {
      backgroundColor: propBackgroundColor1,
    };
  }, [propBackgroundColor1]);

  const coucheTardStyle = useMemo(() => {
    return {
      minWidth: propMinWidth1,
    };
  }, [propMinWidth1]);

  return (
    <div className="adjacency-matrix" style={adjacencyMatrixStyle}>
      <div className="adjacency-list">
        <button className="shortest-path-tree" style={shortestPathTreeStyle}>
          <div className="shortest-path-tree-child" style={rectangleDivStyle} />
          <img
            className="twemojinight-with-stars-icon1"
            loading="lazy"
            alt=""
            src={twemojinightWithStars}
          />
        </button>
      </div>
      <div className="couche-tard1" style={coucheTardStyle}>
        {coucheTard}
      </div>
    </div>
  );
};

export default FrameComponent;
