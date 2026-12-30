import { useCallback, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import Loader from './components/common/Loader/Loader';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const completeIntro = useCallback(() => setIntroComplete(true), []);

  return (
    <BrowserRouter>
      <Loader onComplete={completeIntro} />
      <AppRoutes introComplete={introComplete} />
    </BrowserRouter>
  );
}
