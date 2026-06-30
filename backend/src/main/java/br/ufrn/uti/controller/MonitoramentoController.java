package br.ufrn.uti.controller;

import br.ufrn.uti.dto.LeitoDTO;
import br.ufrn.uti.dto.PacienteDTO;
import br.ufrn.uti.entity.TipoAlarme;
import br.ufrn.uti.service.LeitoService;
import br.ufrn.uti.service.PacienteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/monitoramento")
@RequiredArgsConstructor
public class MonitoramentoController {

    private final PacienteService pacienteService;
    private final LeitoService leitoService;

    @GetMapping
    public ResponseEntity<?> painel() {
        List<PacienteDTO> pacientes = pacienteService.listarAtivos();
        List<LeitoDTO> leitos = leitoService.listarAtivos();
        long alertasAtivos = pacientes.stream()
                .filter(p -> p.getTipoAlarme() != null && p.getTipoAlarme() != TipoAlarme.NORMAL)
                .count();

        return ResponseEntity.ok(Map.of(
                "pacientes", pacientes,
                "leitos", leitos,
                "resumo", Map.of(
                        "totalPacientes", pacientes.size(),
                        "totalLeitos", leitos.size(),
                        "leitosLivres", leitos.stream().filter(l -> "DISPONIVEL".equals(String.valueOf(l.getStatus()))).count(),
                        "alertasAtivos", alertasAtivos
                )
        ));
    }
}
