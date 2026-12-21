import ServiceCard from './ServiceCard';

const services = [
  {
    title: 'Car Booking',
    description: 'Book a comfortable car for your trip.'
  },
  {
    title: 'Airport Transfer',
    description: 'Easy transportation to the airport.'
  },
  {
    title: 'City Rides',
    description: 'Travel anywhere within the city.'
  }
];

const ServicesSection = () => {
  return (
    <section className="services" id="services">
      <h2 className="services-title">Our Services</h2>
      <div className="services-list">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
