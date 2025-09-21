// lib/data.ts
// OpenWeather API'den dönen veri tipi
export interface WeatherData {
    name: string; // şehir adı
    main: {
        temp: number;     // sıcaklık (°C)
        humidity: number; // nem (%)
    };
    weather: {
        description: string; // hava durumu açıklaması
    }[];
}
export async function getPosts(city: string): Promise<WeatherData> {
    const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

    // Eski satırı değiştir
    // const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // Yeni satır:
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);



    const data: WeatherData = await response.json();
    return data;
}
