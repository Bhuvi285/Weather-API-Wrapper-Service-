package com.weather.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.weather.exception.CityNotFoundException;
import com.weather.exception.WeatherApiException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriComponentsBuilder;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.client.ResourceAccessException;
import com.weather.exception.WeatherApiException;

@Component
public class WeatherApiClient {

    private final RestClient restClient;

    @Value("${weather.api.base-url}")
    private String baseUrl;

    @Value("${weather.api.key}")
    private String apiKey;

    public WeatherApiClient(RestClient restClient) {
        this.restClient = restClient;
    }


    public JsonNode getWeather(String city) {

        var uri = UriComponentsBuilder
                .fromUriString(baseUrl)
                .pathSegment(city)
                .queryParam("key", apiKey)
                .queryParam("unitGroup", "metric")
                .queryParam("include", "current")
                .queryParam("contentType", "json")
                .build()
                .encode()
                .toUri();

        try {

            return restClient.get()
                    .uri(uri)
                    .retrieve()
                    .body(JsonNode.class);

        } catch (RestClientResponseException ex) {

            int status = ex.getStatusCode().value();

            if (status == 404) {
                throw new CityNotFoundException(
                        "Weather information not found for city: " + city
                );
            }

            if (status == 400) {
                throw new WeatherApiException(
                        "Invalid weather API request."
                );
            }

            if (status == 401 || status == 403) {
                throw new WeatherApiException(
                        "Weather service authentication failed."
                );
            }

            if (status == 429) {
                throw new WeatherApiException(
                        "Weather service request limit exceeded. Try again later."
                );
            }

            throw new WeatherApiException(
                    "Weather service is currently unavailable."
            );

        } catch (ResourceAccessException ex) {

            throw new WeatherApiException(
                    "Unable to connect to the weather service. Please try again later."
            );
        }

    }
}