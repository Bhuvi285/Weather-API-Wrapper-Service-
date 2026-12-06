
const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL || ''}/api/weather`;

export const getWeatherByCity = async (city) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/${encodeURIComponent(city)}`
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);

      throw new Error(
        errorData?.message || `Weather request failed (${response.status})`
      );
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error('Weather API Error:', error);
    throw error;
  }
};
