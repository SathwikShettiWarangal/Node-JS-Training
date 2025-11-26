import fs from 'fs/promises';
import { fetchWeather } from './services/weatherService.js';
import { log } from './utils/logger.js';

async function loadConfig() {
  log("Reading user configuration ...");
  const data = await fs.readFile('./config.json', 'utf-8');
  return JSON.parse(data);
}

async function displayWeather() {
  try {
    const config = await loadConfig();
    log(`Fetching weather data for ${config.cities.join(', ')} ...`);
    const weatherData = await fetchWeather(config.cities);

    weatherData.forEach(w =>
      log(`Weather in ${w.city}: ${w.temp}℃, ${w.condition}`)
    );
  } catch (err) {
    console.error("Error loading weather:", err.message);
  }
}

setImmediate(() => log("setImmediate callback executed"));
setTimeout(() => log("setTimeout callback executed after 0ms"), 0);

setInterval(() => {
  log("Scheduled weather refresh in 10 minutes");
  displayWeather();
}, 10 * 60 * 1000);

displayWeather();
