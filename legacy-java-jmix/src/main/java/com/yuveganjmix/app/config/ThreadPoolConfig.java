package com.yuveganjmix.app.config;

import java.util.concurrent.ExecutorService;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

@Configuration
public class ThreadPoolConfig {
	@Bean(name = "siteGenTaskExecutor")
	public ThreadPoolTaskExecutor siteGenThreadPoolTaskExecutor() {
		ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
		executor.setCorePoolSize(4); // Set core pool size to the number of CPU cores
		executor.setMaxPoolSize(8); // Set max pool size to a multiple of the core pool size
		executor.setThreadNamePrefix("siteGenTaskExecutor-");
		executor.initialize();
		return executor;
	}
}
