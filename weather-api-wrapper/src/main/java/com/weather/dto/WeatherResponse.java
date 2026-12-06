
package com.weather.dto;

public class WeatherResponse {

    private String city;
    private double temperature;
    private double feelsLike;
    private double humidity;
    private double windSpeed;
    private String condition;

    public WeatherResponse() {
    }

    public WeatherResponse(
            String city,
            double temperature,
            double feelsLike,
            double humidity,
            double windSpeed,
            String condition
    ) {
        this.city = city;
        this.temperature = temperature;
        this.feelsLike = feelsLike;
        this.humidity = humidity;
        this.windSpeed = windSpeed;
        this.condition = condition;
    }

    public String getCity() {
        return city;
    }

    public double getTemperature() {
        return temperature;
    }

    public double getFeelsLike() {
        return feelsLike;
    }

    public double getHumidity() {
        return humidity;
    }

    public double getWindSpeed() {
        return windSpeed;
    }

    public String getCondition() {
        return condition;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public void setTemperature(double temperature) {
        this.temperature = temperature;
    }

    public void setFeelsLike(double feelsLike) {
        this.feelsLike = feelsLike;
    }

    public void setHumidity(double humidity) {
        this.humidity = humidity;
    }

    public void setWindSpeed(double windSpeed) {
        this.windSpeed = windSpeed;
    }

    public void setCondition(String condition) {
        this.condition = condition;
    }
}
