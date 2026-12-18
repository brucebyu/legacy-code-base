package com.yuveganjmix.app.config;

import java.util.Arrays;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@Order(Ordered.HIGHEST_PRECEDENCE)
public class PublicSecurityConfigAdapter {
	public SecurityFilterChain filterChainApp3(HttpSecurity http) throws Exception {
		http.authorizeRequests().antMatchers("/css/**", "/js/**", "/images/**","/assets/**", "/public/**").permitAll()
				.and().cors().configurationSource(corsConfigurationSource());


		return http.build();
	}

	private CorsConfigurationSource corsConfigurationSource() {
		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		CorsConfiguration config = new CorsConfiguration();
		config.setAllowedOrigins(Arrays.asList("http://192.168.1.68", "http://192.168.1.67", "http://192.168.1.65")); // Add allowed IP addresses here separated by commas
		config.addAllowedHeader("*");
		config.addAllowedMethod("*");
		source.registerCorsConfiguration("/**", config);

		return source;
	}
}
