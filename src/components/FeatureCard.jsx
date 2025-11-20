import PropTypes from "prop-types";

/**
 * FeatureCard - Reusable card component for "How It Works" section
 * @param {Object} props
 * @param {number} props.number - Step number (1, 2, or 3)
 * @param {string} props.title - Card title
 * @param {string} props.description - Card description text
 * @param {React.ReactNode} props.icon - SVG icon component
 * @param {string} props.bgColor - Background color for icon circle
 * @param {boolean} props.isVisible - Whether card is visible (for animation)
 */
export default function FeatureCard({
  number,
  title,
  description,
  icon,
  bgColor,
  isVisible = true,
}) {
  return (
    <div
      className={`bg-white p-8 text-center transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${number * 100}ms` }}
    >
      {/* Icon Circle */}
      <div
        className="mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: bgColor }}
        role="img"
        aria-label={`${title} icon`}
      >
        {icon}
      </div>

      {/* Title with number */}
      <h3 className="font-semibold text-xl text-gray-900 mb-3">
        {number}. {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-base leading-relaxed">{description}</p>
    </div>
  );
}

FeatureCard.propTypes = {
  number: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  bgColor: PropTypes.string.isRequired,
  isVisible: PropTypes.bool,
};
