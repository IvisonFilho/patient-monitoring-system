package br.ufrn.uti.dto;

import br.ufrn.uti.entity.FaixaEtaria;
import br.ufrn.uti.entity.TipoAlarme;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PacienteDTO {
    private Long id;

    @NotBlank
    private String nomeCompleto;

    @NotBlank
    private String numeroLeito;

    @NotNull @Past
    private LocalDate dataNascimento;

    // somente leitura — calculado pelo servidor
    private FaixaEtaria faixaEtaria;

    private String observacoes;

    private Integer saturacaoOxigenio;
    private Integer frequenciaCardiaca;
    private Double temperatura;
    private TipoAlarme tipoAlarme;
}
