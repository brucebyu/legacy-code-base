package com.yuveganjmix.app.config;

import org.apache.catalina.Executor;
import org.apache.catalina.core.StandardThreadExecutor;
import org.springframework.boot.web.embedded.tomcat.TomcatWebServer;
import org.springframework.boot.web.servlet.context.ServletWebServerInitializedEvent;
import org.springframework.context.ApplicationListener;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class LogConfig {

    @Bean
    public ApplicationListener<ServletWebServerInitializedEvent> tomcatThreadPoolLogger() {
        return event -> {
            System.out.println("-------------- Web Server Started -----------------");
            System.out.println("Server: " + event.getWebServer().getClass().getSimpleName());
            System.out.println("Port: " + event.getWebServer().getPort());

            if (event.getWebServer() instanceof TomcatWebServer) {
                TomcatWebServer tomcatWebServer = (TomcatWebServer) event.getWebServer();

                try {
                    var tomcat = tomcatWebServer.getTomcat();
                    var service = tomcat.getService();

                    // Check for custom executors
                    Executor[] executors = service.findExecutors();
                    if (executors.length > 0) {
                        System.out.println("Custom Executors found: " + executors.length);
                        for (Executor executor : executors) {
                            if (executor instanceof StandardThreadExecutor) {
                                StandardThreadExecutor ste = (StandardThreadExecutor) executor;
                                System.out.println("  Executor: " + ste.getName());
                                System.out.println("  Max threads: " + ste.getMaxThreads());
                                System.out.println("  Active threads: " + ste.getActiveCount());
                                System.out.println("  Pool size: " + ste.getPoolSize());
                            }
                        }
                    } else {
                        System.out.println("No custom executors - using connector defaults");

                        // Show connector basic info
                        for (var connector : service.findConnectors()) {
                            System.out.println("Connector " + connector.getPort() + ":");
                            System.out.println("  Protocol: " + connector.getProtocol());
                            System.out.println("  Scheme: " + connector.getScheme());

                            // Try to get thread info from connector attributes
                            Object maxThreads = connector.getAttribute("maxThreads");
                            Object minSpareThreads = connector.getAttribute("minSpareThreads");

                            if (maxThreads != null) {
                                System.out.println("  Max threads: " + maxThreads);
                            }
                            if (minSpareThreads != null) {
                                System.out.println("  Min spare threads: " + minSpareThreads);
                            }
                        }
                    }
                } catch (Exception e) {
                    System.out.println("Could not access Tomcat internals: " + e.getMessage());
                }
            }

            System.out.println("--------------------------------------------------------");
        };
    }
}