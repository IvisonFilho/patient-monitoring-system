package br.ufrn.uti.dto;

import br.ufrn.uti.entity.StatusLeito;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class LeitoDTO {
    private Long id;

    @NotBlank
    private String numero;

    @NotBlank
    private String setor;

    private StatusLeito status;
    private String observacoes;
}
