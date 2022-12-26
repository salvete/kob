package com.kob.backend.controller;


import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * @description:
 */
@RestController
public class IndexController {
    @RequestMapping("/")
    private String index() {
        return "这是主页面";
    }
}
