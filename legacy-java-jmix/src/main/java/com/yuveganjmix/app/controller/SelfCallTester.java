package com.yuveganjmix.app.controller;

import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.boot.context.event.ApplicationReadyEvent;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

//@Component
public class SelfCallTester {

    @EventListener(ApplicationReadyEvent.class)
    public void testSelfCall() throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8080/public/disclaimer"))
                //.uri(URI.create("http://192.168.1.74:8080/public/disclaimer"))
                .build();

        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println("Self-call status: " + response.statusCode());
        System.out.println("Self-call body length: " + response.body().length());
    }
}
