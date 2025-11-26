export async function fetchWeather(cities) {
    return new Promise(resolve => {
      setTimeout(() => {
        const data = cities.map(city => {
          switch (city) {
            case 'New York': return { city, temp: 25, condition: 'Sunny' };
            case 'London': return { city, temp: 18, condition: 'Cloudy' };
            case 'Tokyo': return { city, temp: 30, condition: 'Rain' };
            default: return { city, temp: 22, condition: 'Clear' };
          }
        });
        resolve(data);
      }, 1000);
    });
  }
  