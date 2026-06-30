package br.ufrn.uti.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

/**
 * Entidade A — Paciente e Leito.
 * Contém identificação, número do leito e classificação etária automática.
 */
@Entity
@Table(name = "pacientes")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Paciente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 200)
    private String nomeCompleto;

    @NotBlank
    @Column(nullable = false, unique = true, length = 10)
    private String numeroLeito;

    @NotNull
    @Past
    @Column(nullable = false)
    private LocalDate dataNascimento;

    /**
     * Calculado automaticamente antes de persistir/atualizar.
     * Determina qual perfil de alarme clínico será aplicado.
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private FaixaEtaria faixaEtaria;

    @Column(length = 500)
    private String observacoes;

    private Integer saturacaoOxigenio;

    private Integer frequenciaCardiaca;

    private Double temperatura;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private TipoAlarme tipoAlarme = TipoAlarme.NORMAL;

    @Column(nullable = false)
    @Builder.Default
    private boolean ativo = true;

    @PrePersist
    @PreUpdate
    private void calcularFaixaEtaria() {
        if (dataNascimento != null) {
            this.faixaEtaria = FaixaEtaria.calcular(dataNascimento);
        }
        if (tipoAlarme == null) {
            this.tipoAlarme = TipoAlarme.NORMAL;
        }
    }
}
