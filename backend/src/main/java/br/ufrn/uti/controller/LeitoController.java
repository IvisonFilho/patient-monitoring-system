package br.ufrn.uti.controller;

import br.ufrn.uti.dto.LeitoDTO;
import br.ufrn.uti.service.LeitoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leitos")
@RequiredArgsConstructor
public class LeitoController {

    private final LeitoService leitoService;

    @GetMapping
    public ResponseEntity<List<LeitoDTO>> listar() {
        return ResponseEntity.ok(leitoService.listarAtivos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeitoDTO> buscar(@PathVariable Long id) {
        return ResponseEntity.ok(leitoService.buscarPorId(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MEDICO', 'ENFERMEIRO')")
    public ResponseEntity<LeitoDTO> criar(@Valid @RequestBody LeitoDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(leitoService.criar(dto));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('MEDICO', 'ENFERMEIRO')")
    public ResponseEntity<LeitoDTO> atualizar(@PathVariable Long id,
                                               @Valid @RequestBody LeitoDTO dto) {
        return ResponseEntity.ok(leitoService.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('MEDICO', 'ENFERMEIRO')")
    public ResponseEntity<Void> inativar(@PathVariable Long id) {
        leitoService.inativar(id);
        return ResponseEntity.noContent().build();
    }
}
