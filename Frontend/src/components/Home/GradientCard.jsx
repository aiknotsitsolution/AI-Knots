/**
 * Figma gradient-border card.
 * The gradient border itself lives in index.css (.figma-gradient-card).
 * Extra classes (padding, shadow, layout) are passed from the caller so the
 * rendered markup stays exactly the same as before the refactor.
 */
const GradientCard = ({ children, className = "", ...props }) => {
  return (
    <div className={`figma-gradient-card ${className}`.trim()} {...props}>
      {children}
    </div>
  );
};

export default GradientCard;
