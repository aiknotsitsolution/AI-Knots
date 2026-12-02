/**
 * Plain rounded card used across the site (white / off-white variants).
 * Shared shape and responsive spacing come from the design tokens; background,
 * shadow and layout remain with the caller.
 */
const PlainCard = ({ children, className = "", ...props }) => {
  return (
    <div className={`site-card ${className}`.trim()} {...props}>
      {children}
    </div>
  );
};

export default PlainCard;
