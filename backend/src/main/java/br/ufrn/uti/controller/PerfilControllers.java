package br.ufrn.uti.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

// ─── Médico ───────────────────────────────────────────────────────────────────

@RestController
@RequestMapping("/api/prescricoes")
class PrescricaoController {

    /** GET /api/prescricoes — somente MEDICO */
    @GetMapping
    @PreAuthorize("hasRole('MEDICO')")
    public ResponseEntity<?> listar(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(Map.of(
            "acessadoPor", user.getUsername(),
            "prescricoes", java.util.List.of(
                Map.of("paciente", "Ana Beatriz S.", "leito", "L-01",
                       "medicamento", "Dipirona 500mg EV", "posologia", "6/6h"),
                Map.of("paciente", "Pedro Henrique M.", "leito", "L-04",
                       "medicamento", "Amoxicilina 250mg VO", "posologia", "8/8h")
            )
        ));
    }
}

@RestController
@RequestMapping("/api/evolucao")
class EvolucaoController {

    /** GET /api/evolucao — somente MEDICO */
    @GetMapping
    @PreAuthorize("hasRole('MEDICO')")
    public ResponseEntity<?> listar(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(Map.of(
            "acessadoPor", user.getUsername(),
            "registros", java.util.List.of(
                Map.of("paciente", "Isabela F.", "leito", "L-07",
                       "evolucao", "Paciente estável, aguarda hemograma.")
            )
        ));
    }
}

// ─── Enfermeiro ───────────────────────────────────────────────────────────────

@RestController
@RequestMapping("/api/insumos")
class InsumosController {

    /** GET /api/insumos — somente ENFERMEIRO */
    @GetMapping
    @PreAuthorize("hasRole('ENFERMEIRO')")
    public ResponseEntity<?> listar(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(Map.of(
            "acessadoPor", user.getUsername(),
            "insumos", java.util.List.of(
                Map.of("item", "Luvas P", "estoque", 18, "minimo", 30, "alerta", true),
                Map.of("item", "Seringa 10ml", "estoque", 64, "minimo", 20, "alerta", false)
            )
        ));
    }
}

@RestController
@RequestMapping("/api/assistencia")
class AssistenciaController {

    @GetMapping
    @PreAuthorize("hasRole('ENFERMEIRO')")
    public ResponseEntity<?> listar(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(Map.of(
            "acessadoPor", user.getUsername(),
            "registros", java.util.List.of(
                Map.of("acao", "Curativo leito L-04", "horario", "08:30"),
                Map.of("acao", "Banho no leito L-01", "horario", "09:00")
            )
        ));
    }
}

// ─── Coordenador ─────────────────────────────────────────────────────────────

@RestController
@RequestMapping("/api/supervisao")
class SupervisaoController {

    /** GET /api/supervisao — somente COORDENADOR (acesso remoto macro) */
    @GetMapping
    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<?> visaoGeral(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(Map.of(
            "acessadoPor", user.getUsername(),
            "unidade", Map.of(
                "totalLeitos", 10,
                "ocupados", 3,
                "alertasAtivos", 1,
                "equipePresenteCount", 4
            ),
            "nota", "Acesso remoto somente leitura — coordenador diarista"
        ));
    }
}
