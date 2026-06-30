package br.ufrn.uti.repository;

import br.ufrn.uti.entity.Leito;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LeitoRepository extends JpaRepository<Leito, Long> {
    List<Leito> findByAtivoTrueOrderByNumeroAsc();
    Optional<Leito> findByNumero(String numero);
}
