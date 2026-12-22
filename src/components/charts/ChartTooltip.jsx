import PropTypes from "prop-types";

export default function ChartTooltip({ color, children }) {
  return (
    <div style={{ padding: 4, color, background: "#222222" }}>
      <strong>{children}</strong>
    </div>
  );
}

ChartTooltip.propTypes = {
  color: PropTypes.string,
  children: PropTypes.node,
};
