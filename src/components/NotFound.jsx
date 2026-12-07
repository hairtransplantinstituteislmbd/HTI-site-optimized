// src/components/NotFound.jsx
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ padding: '200px 7% 100px', textAlign: 'center' }}>
    <h1>Page not found</h1>
    <p>The page you are looking for does not exist or has moved.</p>
    <p>
      <Link to="/">Go to the homepage</Link>
    </p>
  </div>
);

export default NotFound;
