import './style.css';
import { render } from './renderer';
import { render$ as mainView$ } from './components/main';
import { initializeDefaultFeeds } from './models/feeds';

// Initialize default feeds on first load
initializeDefaultFeeds();

// Get the app container
const appContainer = document.getElementById('app');

if (!appContainer) {
  throw new Error('App container not found');
}

// Render the application
render(mainView$(), appContainer);