const Label = ({ htmlFor, children, className = "" }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-n-1 text-sm font-medium ${className}`}
    >
      {children}
    </label>
  );
};

export default Label;