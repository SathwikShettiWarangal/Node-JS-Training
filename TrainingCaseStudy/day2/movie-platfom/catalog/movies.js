export const movieCatalog = ["Inception", "The Matrix", "Interstellar"];

export function loadCatalog() {
  console.log(`INFO: Movie catalog loaded: ${JSON.stringify(movieCatalog)}`);
}
