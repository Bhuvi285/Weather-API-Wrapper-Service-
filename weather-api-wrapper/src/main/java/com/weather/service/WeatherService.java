
package com.weather.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.weather.client.WeatherApiClient;
import com.weather.dto.WeatherResponse;
import org.springframework.stereotype.Service;
import org.springframework.data.redis.core.RedisTemplate;

import java.time.Duration;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class WeatherService {

    private final WeatherApiClient weatherApiClient;
    private final RedisTemplate<String, WeatherResponse> redisTemplate;

    private static final Logger logger =
            LoggerFactory.getLogger(WeatherService.class);

    public WeatherService(
            WeatherApiClient weatherApiClient,
            RedisTemplate<String, WeatherResponse> redisTemplate
    ) {
        this.weatherApiClient = weatherApiClient;
        this.redisTemplate = redisTemplate;
    }

    public WeatherResponse getWeather(String city) {

        String normalizedCity = city.trim();

        String cacheKey = "weather:" +
                normalizedCity.toLowerCase(java.util.Locale.ROOT);

        // Step 1: Check Redis
        WeatherResponse cachedWeather = null;

        logger.debug("Checking Redis cache for city: {}", city);

        try {
            cachedWeather = redisTemplate.opsForValue().get(cacheKey);
        } catch (Exception ex) {
            logger.warn("Redis unavailable. Fetching from external API..." , ex);
        }

        // Step 2: Return cached data if available
        if (cachedWeather != null) {
            logger.info("Fetching weather from Redis cache...");
            return cachedWeather;
        }

        // Step 3: Cache miss - call external API
        logger.info("Fetching weather from Visual Crossing API...");

        JsonNode response = weatherApiClient.getWeather(normalizedCity);
        JsonNode current = response.path("currentConditions");

        // Step 4: Convert API response into DTO
        WeatherResponse weatherResponse = new WeatherResponse(
                response.path("resolvedAddress").asText(),
                current.path("temp").asDouble(),
                current.path("feelslike").asDouble(),
                current.path("humidity").asDouble(),
                current.path("windspeed").asDouble(),
                current.path("conditions").asText()
        );

        // Step 5: Store the result in Redis for 12 hours
        try {
            redisTemplate.opsForValue().set(
                    cacheKey,
                    weatherResponse,
                    Duration.ofHours(12)
            );
        } catch (Exception ex) {
            logger.warn("Unable to store weather data in Redis.", ex);
        }

        // Step 6: Return the response
        return weatherResponse;
    }
}
