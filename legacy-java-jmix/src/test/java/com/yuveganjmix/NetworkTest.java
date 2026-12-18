package com.yuveganjmix;

import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.Socket;
import java.net.URL;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;


class NetwokTest {
    public static void main(String[] args) throws Exception {
        System.out.println("preferIPv4Stack: " + System.getProperty("java.net.preferIPv4Stack"));



//        URL url = new URL("http://127.0.0.1:8080/public/");
//        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//        conn.setRequestMethod("GET");
//        conn.setConnectTimeout(5000);
//        conn.setReadTimeout(5000);
//
//        int responseCode = conn.getResponseCode();
//        System.out.println("Response: " + responseCode);

        InetAddress addr = InetAddress.getByName("localhost");
        System.out.println("localhost resolves to: " + addr.getHostAddress());

        // Check raw socket
        try (Socket socket = new Socket("127.0.0.1", 8080)) {
            System.out.println("Socket connect to 127.0.0.1:8080 OK");
        } catch (Exception e) {
            System.out.println("Socket connect failed: " + e.getMessage());
        }

        HttpClient client = HttpClient.newBuilder()
                .version(HttpClient.Version.HTTP_1_1)
                .build();

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8080/public/about"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println("Status: " + response.statusCode());
        System.out.println("Body Length: " + response.body().length());

    }
}
