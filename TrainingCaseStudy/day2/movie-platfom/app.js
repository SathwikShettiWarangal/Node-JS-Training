import { login } from './auth/auth.js';
import { loadCatalog } from './catalog/movies.js';
import { loadWatchlist, addToWatchlist } from './watchlist/watchlist.js';
import { log } from './utils/logger.js';

log('App initialized successfully');
login(202);
loadCatalog();
loadWatchlist();

log("User clicked 'Recommended' - loading recommendation engine dynamically");
import('./recommendations/recommend.js').then(module => {
  const recommended = module.getRecommendations();
  addToWatchlist("Dune"); 
});
