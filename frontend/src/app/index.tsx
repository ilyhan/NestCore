import { QueryClientProvider } from '@tanstack/react-query';
import { AppRouter } from './app-router';
import { queryClient } from '@/shared/api';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />;
    </QueryClientProvider>
  );
}

export default App;
