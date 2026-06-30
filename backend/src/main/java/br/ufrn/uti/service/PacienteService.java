package br.ufrn.uti.service;

import br.ufrn.uti.dto.PacienteDTO;
import br.ufrn.uti.entity.Paciente;
import br.ufrn.uti.entity.TipoAlarme;
import br.ufrn.uti.repository.PacienteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PacienteService {

    private final PacienteRepository pacienteRepository;

    public List<PacienteDTO> listarAtivos() {
        return pacienteRepository.findByAtivoTrue()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public PacienteDTO buscarPorId(Long id) {
        Paciente p = pacienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Paciente não encontrado: " + id));
        return toDTO(p);
    }

    public PacienteDTO criar(PacienteDTO dto) {
        Paciente p = Paciente.builder()
                .nomeCompleto(dto.getNomeCompleto())
                .numeroLeito(dto.getNumeroLeito())
                .dataNascimento(dto.getDataNascimento())
                .observacoes(dto.getObservacoes())
                .saturacaoOxigenio(dto.getSaturacaoOxigenio())
                .frequenciaCardiaca(dto.getFrequenciaCardiaca())
                .temperatura(dto.getTemperatura())
                .tipoAlarme(dto.getTipoAlarme() == null ? TipoAlarme.NORMAL : dto.getTipoAlarme())
                .ativo(true)
                .build();
        // faixaEtaria calculada automaticamente via @PrePersist
        return toDTO(pacienteRepository.save(p));
    }

    public PacienteDTO atualizar(Long id, PacienteDTO dto) {
        Paciente p = pacienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Paciente não encontrado: " + id));
        p.setNomeCompleto(dto.getNomeCompleto());
        p.setNumeroLeito(dto.getNumeroLeito());
        p.setDataNascimento(dto.getDataNascimento());
        p.setObservacoes(dto.getObservacoes());
        p.setSaturacaoOxigenio(dto.getSaturacaoOxigenio());
        p.setFrequenciaCardiaca(dto.getFrequenciaCardiaca());
        p.setTemperatura(dto.getTemperatura());
        p.setTipoAlarme(dto.getTipoAlarme() == null ? TipoAlarme.NORMAL : dto.getTipoAlarme());
        return toDTO(pacienteRepository.save(p));
    }

    public void inativar(Long id) {
        Paciente p = pacienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Paciente não encontrado: " + id));
        p.setAtivo(false);
        pacienteRepository.save(p);
    }

    private PacienteDTO toDTO(Paciente p) {
        return PacienteDTO.builder()
                .id(p.getId())
                .nomeCompleto(p.getNomeCompleto())
                .numeroLeito(p.getNumeroLeito())
                .dataNascimento(p.getDataNascimento())
                .faixaEtaria(p.getFaixaEtaria())
                .observacoes(p.getObservacoes())
                .saturacaoOxigenio(p.getSaturacaoOxigenio())
                .frequenciaCardiaca(p.getFrequenciaCardiaca())
                .temperatura(p.getTemperatura())
                .tipoAlarme(p.getTipoAlarme())
                .build();
    }
}
