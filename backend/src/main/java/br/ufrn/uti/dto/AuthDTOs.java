package br.ufrn.uti.dto;

import br.ufrn.uti.entity.FaixaEtaria;
import br.ufrn.uti.entity.PerfilAcesso;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

// ─── Auth ────────────────────────────────────────────────────────────────────

public class AuthDTOs {

    @Getter @Setter
    public static class LoginRequest {
        @NotBlank private String username;
        @NotBlank private String senha;
    }

    @Getter @AllArgsConstructor
    public static class LoginResponse {
        private String token;
        private String nomeCompleto;
        private PerfilAcesso perfil;
    }
}

// ─── Paciente ─────────────────────────────────────────────────────────────────

class PacienteDTOs {

    @Getter @Setter
    public static class CriarPacienteRequest {
        @NotBlank  private String nomeCompleto;
        @NotBlank  private String numeroLeito;
        @NotNull @Past private LocalDate dataNascimento;
        private String observacoes;
    }

    @Getter @AllArgsConstructor
    public static class PacienteResponse {
        private Long id;
        private String nomeCompleto;
        private String numeroLeito;
        private LocalDate dataNascimento;
        private FaixaEtaria faixaEtaria;
        private String observacoes;
    }
}
