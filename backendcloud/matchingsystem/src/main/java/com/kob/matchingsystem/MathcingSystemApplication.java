package com.kob.matchingsystem;

import com.kob.matchingsystem.service.impl.MatchingServiceImpl;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * @description:
 */
@SpringBootApplication
public class MathcingSystemApplication {
    public static void main(String[] args){
        MatchingServiceImpl.matchingPool.start();
        SpringApplication.run(MathcingSystemApplication.class, args);
    }
}
