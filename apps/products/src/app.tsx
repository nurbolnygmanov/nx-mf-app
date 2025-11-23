import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import './styles.css';
import RemoteButton from './components/remote-button';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <StrictMode>
    <RemoteButton />
  </StrictMode>
);
