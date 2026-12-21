import Button from './Button';

const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <h1 className="hero-title">Welcome to TransportGo</h1>
      <p className="hero-description">Book your transportation easily, quickly, and safely.</p>
      <Button />
    </section>
  );
};

export default HeroSection;
