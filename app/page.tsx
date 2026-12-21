import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import Button from "../components/Button";

const HomePage = () => {
  return (
    <main>
      <Heading text="Welcome to My Website" />
      <Paragraph text="This is a simple HTML website." />
      <Button label="Click Me" />
    </main>
  );
};

export default HomePage;
