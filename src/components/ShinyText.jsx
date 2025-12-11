const ShinyText = ({ text, disabled = false, speed = 2, className = '' }) => {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`bg-clip-text inline-block ${
        disabled ? '' : 'animate-shine'
      } ${className}`.trim()}
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 60%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        animationDuration
      }}
    >
      {text}
    </span>
  );
};

export default ShinyText;

