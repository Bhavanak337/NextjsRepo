import ServiceCard from './ServiceCard';

const ServicesSection: React.FC = () => {
  return (
    <section className="services" id="services">
      <h2 className="services-title">Our Services</h2>
      <div className="services-list">
        <ServiceCard title="Car Booking" description="Book a comfortable car for your trip." />
        <ServiceCard title="Airport Transfer" description="Easy transportation to the airport." />
        <ServiceCard title="City Rides" description="Travel anywhere within the city." />
      </div>
    </section>
  );
};

export default ServicesSection;
