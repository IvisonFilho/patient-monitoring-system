package br.ufrn.uti.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "leitos")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Leito {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, unique = true, length = 10)
    private String numero;

    @NotBlank
    @Column(nullable = false, length = 80)
    private String setor;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusLeito status;

    @Column(length = 500)
    private String observacoes;

    @Column(nullable = false)
    @Builder.Default
    private boolean ativo = true;

    @PrePersist
    private void prePersist() {
        if (status == null) {
            status = StatusLeito.DISPONIVEL;
        }
    }
}
