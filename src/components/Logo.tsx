interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <img
      src="/swift-signs-logo.png"
      alt="Swift Signs"
      className={className}
    />
  );
}
