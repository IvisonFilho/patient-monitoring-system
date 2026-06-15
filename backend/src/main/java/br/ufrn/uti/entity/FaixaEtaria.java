package br.ufrn.uti.entity;

/**
 * Classificação etária pediátrica automática.
 * Define os perfis de alarme (faixas de normalidade distintas).
 */
public enum FaixaEtaria {
    LACTENTE,       // 0 a 2 anos
    CRIANCA,        // 2 a 12 anos
    ADOLESCENTE;    // 12 a 18 anos

    /**
     * Calcula a faixa etária a partir da data de nascimento.
     */
    public static FaixaEtaria calcular(java.time.LocalDate nascimento) {
        int anos = java.time.Period.between(nascimento, java.time.LocalDate.now()).getYears();
        if (anos < 2) return LACTENTE;
        if (anos < 12) return CRIANCA;
        return ADOLESCENTE;
    }
}
