package com.coders.collab_doc_editor.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class ConfigClass {
	
	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder(12);
	}
	
	@Bean
	public CorsConfigurationSource corsConfigurationSource() {
	    CorsConfiguration configuration = new CorsConfiguration();
	    
	    // Explicitly allow your local Vite + React port access
	    configuration.setAllowedOrigins(List.of("http://localhost:5173"));
	    
	    // Allow all standard REST methods
	    configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
	    
	    // Allow standard authentication headers (like your JWT Authorization Bearer header)
	    configuration.setAllowedHeaders(List.of("Authorization", "Content-Type", "Cache-Control"));
	    
	    // Allow the browser to share cookie tokens if needed
	    configuration.setAllowCredentials(true);

	    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
	    // Apply this rule to every single API mapping endpoint path across the app
	    source.registerCorsConfiguration("/**", configuration);
	    return source;
	}
	
	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) {
		return http.cors(cors -> cors.configurationSource(corsConfigurationSource())).csrf(csrf -> csrf.disable())
				.authorizeHttpRequests(
						auth -> auth.requestMatchers("/api/sample/**", "/api/auth/**", "/api/documents/**","/ws-connect/**").permitAll().anyRequest().authenticated())
				.formLogin(Customizer.withDefaults()).httpBasic(Customizer.withDefaults()).build();

	}

}
