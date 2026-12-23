import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="mx-auto max-w-page px-5 md:px-8 pt-24">
    <p className="font-mono text-haldi text-6xl md:text-8xl font-semibold">404</p>
    <p className="mt-6 text-lg max-w-measure">This page doesn't exist. It may have moved when the site was rebuilt.</p>
    <p className="mt-4">
      <Link to="/" className="link">
        Go to the home page
      </Link>
    </p>
  </section>
);

export default NotFound;
