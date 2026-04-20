import React from "react";

const Screen = React.forwardRef((props, ref) => (
  <section className="screen">
    {props.expression && props.expression !== props.calc && (
      <p className="screen-expression">{props.expression} =</p>
    )}
    <p ref={ref} className="screen-result">{props.calc || "0"}</p>
  </section>
));

export default Screen;
