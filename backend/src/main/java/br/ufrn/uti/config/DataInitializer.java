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
    private final LeitoRepository leitoRepository;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) {
        criarUsuarios();
        criarLeitos();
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
            .saturacaoOxigenio(89)
            .frequenciaCardiaca(158)
            .temperatura(37.8)
            .tipoAlarme(TipoAlarme.SATURACAO)
            .ativo(true).build());

        // Criança (2–12 anos)
        pacienteRepository.save(Paciente.builder()
            .nomeCompleto("Pedro Henrique Melo")
            .numeroLeito("L-04")
            .dataNascimento(LocalDate.of(2018, 7, 22))
            .observacoes("Pneumonia bacteriana. SpO₂ em queda.")
            .saturacaoOxigenio(92)
            .frequenciaCardiaca(134)
            .temperatura(38.7)
            .tipoAlarme(TipoAlarme.TEMPERATURA)
            .ativo(true).build());

        // Adolescente (12–18 anos)
        pacienteRepository.save(Paciente.builder()
            .nomeCompleto("Isabela Ferreira")
            .numeroLeito("L-07")
            .dataNascimento(LocalDate.of(2009, 1, 15))
            .observacoes("Pós-operatório de apendicectomia. Estável.")
            .saturacaoOxigenio(97)
            .frequenciaCardiaca(88)
            .temperatura(36.8)
            .tipoAlarme(TipoAlarme.NORMAL)
            .ativo(true).build());
    }

    private void criarLeitos() {
        if (leitoRepository.count() > 0) return;

        leitoRepository.save(Leito.builder()
            .numero("L-01").setor("UTI Pediatrica").status(StatusLeito.OCUPADO)
            .observacoes("Monitor multiparametrico ativo").ativo(true).build());

        leitoRepository.save(Leito.builder()
            .numero("L-04").setor("UTI Pediatrica").status(StatusLeito.OCUPADO)
            .observacoes("Oxigenoterapia em acompanhamento").ativo(true).build());

        leitoRepository.save(Leito.builder()
            .numero("L-07").setor("UTI Pediatrica").status(StatusLeito.OCUPADO)
            .observacoes("Paciente estavel").ativo(true).build());

        leitoRepository.save(Leito.builder()
            .numero("L-09").setor("UTI Pediatrica").status(StatusLeito.DISPONIVEL)
            .observacoes("Pronto para admissao").ativo(true).build());

        leitoRepository.save(Leito.builder()
            .numero("L-10").setor("UTI Pediatrica").status(StatusLeito.MANUTENCAO)
            .observacoes("Sensor de oximetria em manutencao").ativo(true).build());
    }
}
