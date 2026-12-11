import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Preloader } from '@/components/feedback/Preloader';
import { AppRouter } from '@/routes/AppRouter';

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <BrowserRouter>
      {!ready ? <Preloader onComplete={() => setReady(true)} /> : null}
      <AppRouter />
    </BrowserRouter>
  );
}
