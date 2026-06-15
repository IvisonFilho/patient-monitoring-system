package br.ufrn.uti.entity;

/**
 * Perfis de acesso conforme modelagem D.
 * Médico     → prescrições e evolução clínica
 * Enfermeiro → insumos e assistência
 * Coordenador → supervisão remota (somente leitura macro)
 */
public enum PerfilAcesso {
    MEDICO,
    ENFERMEIRO,
    COORDENADOR
}
