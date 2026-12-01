package com.codecoach;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class CodeCoachApplication {
    public static void main(String[] args) {
        SpringApplication.run(CodeCoachApplication.class, args);
    }
}
