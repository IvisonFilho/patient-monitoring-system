package br.ufrn.uti.service;

import br.ufrn.uti.dto.LeitoDTO;
import br.ufrn.uti.entity.Leito;
import br.ufrn.uti.entity.StatusLeito;
import br.ufrn.uti.repository.LeitoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeitoService {

    private final LeitoRepository leitoRepository;

    public List<LeitoDTO> listarAtivos() {
        return leitoRepository.findByAtivoTrueOrderByNumeroAsc()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public LeitoDTO buscarPorId(Long id) {
        return toDTO(leitoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leito nao encontrado: " + id)));
    }

    public LeitoDTO criar(LeitoDTO dto) {
        Leito leito = Leito.builder()
                .numero(dto.getNumero())
                .setor(dto.getSetor())
                .status(dto.getStatus() == null ? StatusLeito.DISPONIVEL : dto.getStatus())
                .observacoes(dto.getObservacoes())
                .ativo(true)
                .build();
        return toDTO(leitoRepository.save(leito));
    }

    public LeitoDTO atualizar(Long id, LeitoDTO dto) {
        Leito leito = leitoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leito nao encontrado: " + id));
        leito.setNumero(dto.getNumero());
        leito.setSetor(dto.getSetor());
        leito.setStatus(dto.getStatus() == null ? StatusLeito.DISPONIVEL : dto.getStatus());
        leito.setObservacoes(dto.getObservacoes());
        return toDTO(leitoRepository.save(leito));
    }

    public void inativar(Long id) {
        Leito leito = leitoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leito nao encontrado: " + id));
        leito.setAtivo(false);
        leitoRepository.save(leito);
    }

    private LeitoDTO toDTO(Leito leito) {
        return LeitoDTO.builder()
                .id(leito.getId())
                .numero(leito.getNumero())
                .setor(leito.getSetor())
                .status(leito.getStatus())
                .observacoes(leito.getObservacoes())
                .build();
    }
}
