import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './core/config/store.config';
import { AppRouter } from './router/AppRouter';
import { ErrorBoundary } from './core/errors/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </Provider>
    </ErrorBoundary>
  );
}

export default App;
