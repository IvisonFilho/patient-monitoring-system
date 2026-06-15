package br.ufrn.uti.repository;

import br.ufrn.uti.entity.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PacienteRepository extends JpaRepository<Paciente, Long> {
    List<Paciente> findByAtivoTrue();
    Optional<Paciente> findByNumeroLeito(String numeroLeito);
}
