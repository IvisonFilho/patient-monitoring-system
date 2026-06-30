package br.ufrn.uti.config;

import br.ufrn.uti.security.JwtAuthFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.*;
import org.springframework.security.authentication.*;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

/**
 * Configuração de segurança baseada em perfis de acesso (RBAC).
 *
 * Mapeamento de acesso conforme modelagem D:
 *   MEDICO      → /api/prescricoes/**, /api/evolucao/**
 *   ENFERMEIRO  → /api/insumos/**, /api/assistencia/**
 *   COORDENADOR → /api/supervisao/** (somente leitura macro)
 *   Todos autenticados → /api/pacientes/**
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity   // habilita @PreAuthorize nos controllers
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            .cors(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Públicas
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/h2-console/**").permitAll()

                // Todos os profissionais autenticados
                .requestMatchers("/api/pacientes/**").authenticated()
                .requestMatchers("/api/leitos/**").authenticated()
                .requestMatchers("/api/monitoramento/**").authenticated()

                // Médico: prescrições e evolução clínica
                .requestMatchers("/api/prescricoes/**").hasRole("MEDICO")
                .requestMatchers("/api/evolucao/**").hasRole("MEDICO")

                // Enfermeiro: insumos e assistência
                .requestMatchers("/api/insumos/**").hasRole("ENFERMEIRO")
                .requestMatchers("/api/assistencia/**").hasRole("ENFERMEIRO")

                // Coordenador: visão macro remota
                .requestMatchers("/api/supervisao/**").hasRole("COORDENADOR")

                .anyRequest().authenticated()
            )
            .headers(h -> h.frameOptions(f -> f.disable())) // H2 console
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
            throws Exception {
        return config.getAuthenticationManager();
    }
}
