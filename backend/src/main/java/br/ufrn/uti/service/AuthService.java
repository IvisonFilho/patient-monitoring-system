package br.ufrn.uti.service;

import br.ufrn.uti.dto.AuthDTOs.*;
import br.ufrn.uti.entity.Usuario;
import br.ufrn.uti.repository.UsuarioRepository;
import br.ufrn.uti.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authManager;
    private final UserDetailsService userDetailsService;
    private final JwtService jwtService;
    private final UsuarioRepository usuarioRepository;

    public LoginResponse login(LoginRequest req) {
        authManager.authenticate(
            new UsernamePasswordAuthenticationToken(req.getUsername(), req.getSenha())
        );

        UserDetails userDetails = userDetailsService.loadUserByUsername(req.getUsername());
        String token = jwtService.gerarToken(userDetails);

        Usuario usuario = usuarioRepository.findByUsername(req.getUsername()).orElseThrow();

        return new LoginResponse(token, usuario.getNomeCompleto(), usuario.getPerfil());
    }
}
