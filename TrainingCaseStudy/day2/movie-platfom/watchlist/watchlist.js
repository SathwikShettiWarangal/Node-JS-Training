let watchlist = ["Inception", "Interstellar"];

export function loadWatchlist() {
  console.log(`INFO: Watchlist loaded: ${JSON.stringify(watchlist)}`);
}

export function addToWatchlist(movie) {
  watchlist.push(movie);
  console.log(`INFO: User added "${movie}" to watchlist`);
}
