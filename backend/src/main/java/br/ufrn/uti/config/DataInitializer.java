package br.ufrn.uti.config;

import br.ufrn.uti.entity.*;
import br.ufrn.uti.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * Inicializa dados de desenvolvimento.
 * Remove em produção ou substitua por Flyway/Liquibase.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final PacienteRepository pacienteRepository;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) {
        criarUsuarios();
        criarPacientes();
        log.info("=== Dados de desenvolvimento inicializados ===");
        log.info("Usuários: dr.lucas / enf.carla / coord.renata — senha: 'senha123'");
    }

    private void criarUsuarios() {
        if (usuarioRepository.existsByUsername("dr.lucas")) return;

        usuarioRepository.save(Usuario.builder()
            .username("dr.lucas").senha(encoder.encode("senha123"))
            .nomeCompleto("Dr. Lucas Almeida").perfil(PerfilAcesso.MEDICO).ativo(true).build());

        usuarioRepository.save(Usuario.builder()
            .username("enf.carla").senha(encoder.encode("senha123"))
            .nomeCompleto("Enf. Carla Souza").perfil(PerfilAcesso.ENFERMEIRO).ativo(true).build());

        usuarioRepository.save(Usuario.builder()
            .username("coord.renata").senha(encoder.encode("senha123"))
            .nomeCompleto("Dr. Renata Lima").perfil(PerfilAcesso.COORDENADOR).ativo(true).build());
    }

    private void criarPacientes() {
        if (pacienteRepository.count() > 0) return;

        // Lactente (< 2 anos)
        pacienteRepository.save(Paciente.builder()
            .nomeCompleto("Ana Beatriz Souza")
            .numeroLeito("L-01")
            .dataNascimento(LocalDate.of(2024, 3, 10))
            .observacoes("Prematura, 34 semanas. Monitoramento contínuo.")
            .ativo(true).build());

        // Criança (2–12 anos)
        pacienteRepository.save(Paciente.builder()
            .nomeCompleto("Pedro Henrique Melo")
            .numeroLeito("L-04")
            .dataNascimento(LocalDate.of(2018, 7, 22))
            .observacoes("Pneumonia bacteriana. SpO₂ em queda.")
            .ativo(true).build());

        // Adolescente (12–18 anos)
        pacienteRepository.save(Paciente.builder()
            .nomeCompleto("Isabela Ferreira")
            .numeroLeito("L-07")
            .dataNascimento(LocalDate.of(2009, 1, 15))
            .observacoes("Pós-operatório de apendicectomia. Estável.")
            .ativo(true).build());
    }
}
