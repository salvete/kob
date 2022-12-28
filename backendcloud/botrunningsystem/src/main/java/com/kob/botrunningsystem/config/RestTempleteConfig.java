package com.kob.botrunningsystem.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

/**
 * @description:
 */
@Configuration
public class RestTempleteConfig {
    @Bean
    public RestTemplate getRestTemplete(){
        return new RestTemplate();
    }
}
