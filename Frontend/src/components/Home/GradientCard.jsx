/**
 * Figma gradient-border card.
 * The gradient border itself lives in index.css (.figma-gradient-card).
 * Extra classes (padding, shadow, layout) are passed from the caller so the
 * rendered markup stays exactly the same as before the refactor.
 */
const GradientCard = ({ as: Component = "div", children, className = "", ...props }) => {
  return (
    <Component className={`figma-gradient-card ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
};

export default GradientCard;
