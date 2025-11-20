import FeatureCard from "./FeatureCard";
import { PhoneIcon, ClockIcon, ShieldIcon } from "./icons";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

/**
 * HowItWorksSection - Main section component showcasing the 3-step process
 * Features:
 * - Responsive grid layout (3 cols desktop, 1 col mobile)
 * - Lazy-load fade-in animation on scroll
 * - Pixel-perfect match to design specs
 *
 * Usage:
 * ```jsx
 * import HowItWorksSection from './components/HowItWorksSection';
 *
 * function App() {
 *   return <HowItWorksSection />;
 * }
 * ```
 */
export default function HowItWorksSection() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const features = [
    {
      number: 1,
      title: "Order Online",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tincidunt consectetur blandit arcu arcu in vestibulum.",
      icon: <PhoneIcon />,
      bgColor: "#4A5C8F", // Dark blue-purple from image
    },
    {
      number: 2,
      title: "Fast Delivery",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tincidunt consectetur blandit arcu arcu in vestibulum.",
      icon: <ClockIcon />,
      bgColor: "#2D7A3E", // Dark green from image
    },
    {
      number: 3,
      title: "Quality Guaranteed",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tincidunt consectetur blandit arcu arcu in vestibulum.",
      icon: <ShieldIcon />,
      bgColor: "#B8860B", // Dark golden yellow from image
    },
  ];

  return (
    <section ref={sectionRef} className="bg-gray-50 py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            How Amar Shoday Works
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            Shopping made simple in 3 easy steps
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid gap-8 md:gap-6 grid-cols-1 md:grid-cols-3 mb-12">
          {features.map((feature) => (
            <FeatureCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              bgColor={feature.bgColor}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
