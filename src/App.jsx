import { useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { buildRouter } from './routes';

export default function App({ firstVisit = false }) {
  const [router] = useState(() => buildRouter(firstVisit));
  return <RouterProvider router={router} />;
}
