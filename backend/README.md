# Sistema de Monitoramento de Pacientes — UTI Pediátrica
**DIM0518 · UFRN · 2026.1**

## Stack
- Java 17 + Spring Boot 3.2
- Spring Security 6 + JWT (jjwt 0.12)
- JPA / Hibernate + H2 (dev) → troque por PostgreSQL em produção
- Lombok

---

## Como rodar

```bash
cd patient-monitoring
./mvnw spring-boot:run
```

Servidor sobe em `http://localhost:8080`.
Console H2: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:utidb`)

---

## Usuários de desenvolvimento

| Username       | Senha    | Perfil       |
|----------------|----------|--------------|
| dr.lucas       | senha123 | MEDICO       |
| enf.carla      | senha123 | ENFERMEIRO   |
| coord.renata   | senha123 | COORDENADOR  |

---

## Fluxo de autenticação

### 1. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "dr.lucas",
  "senha": "senha123"
}
```
Resposta:
```json
{
  "token": "eyJhbGciOiJIUzI1...",
  "nomeCompleto": "Dr. Lucas Almeida",
  "perfil": "MEDICO"
}
```

### 2. Usar o token
```http
GET /api/pacientes
Authorization: Bearer eyJhbGciOiJIUzI1...
```

---

## Endpoints e controle de acesso (RBAC)

| Endpoint                  | MEDICO | ENFERMEIRO | COORDENADOR |
|---------------------------|:------:|:----------:|:-----------:|
| GET /api/pacientes        | ✅     | ✅         | ✅          |
| POST /api/pacientes       | ✅     | ❌ 403     | ❌ 403      |
| GET /api/prescricoes      | ✅     | ❌ 403     | ❌ 403      |
| GET /api/evolucao         | ✅     | ❌ 403     | ❌ 403      |
| GET /api/insumos          | ❌ 403 | ✅         | ❌ 403      |
| GET /api/assistencia      | ❌ 403 | ✅         | ❌ 403      |
| GET /api/supervisao       | ❌ 403 | ❌ 403     | ✅          |

---

## Classificação etária automática (Faixa Etária)

Calculada via `@PrePersist / @PreUpdate` na entidade `Paciente`:

| Faixa        | Idade            | Uso clínico                          |
|--------------|------------------|--------------------------------------|
| LACTENTE     | 0 a 2 anos       | FC normal: 100–160 bpm               |
| CRIANCA      | 2 a 12 anos      | FC normal: 70–120 bpm                |
| ADOLESCENTE  | 12 a 18 anos     | FC normal: 60–100 bpm                |

---

## Estrutura de pacotes

```
br.ufrn.uti/
├── config/
│   ├── DataInitializer.java   ← dados de dev
│   └── SecurityConfig.java    ← RBAC central
├── controller/
│   ├── AuthController.java
│   ├── PacienteController.java
│   └── PerfilControllers.java ← Prescricao, Evolucao, Insumos, Supervisao
├── dto/
│   ├── AuthDTOs.java
│   └── PacienteDTO.java
├── entity/
│   ├── FaixaEtaria.java       ← enum com cálculo automático
│   ├── PerfilAcesso.java      ← enum MEDICO | ENFERMEIRO | COORDENADOR
│   ├── Paciente.java
│   └── Usuario.java
├── repository/
│   ├── PacienteRepository.java
│   └── UsuarioRepository.java
├── security/
│   ├── JwtAuthFilter.java
│   └── JwtService.java
└── service/
    ├── AuthService.java
    ├── PacienteService.java
    └── UserDetailsServiceImpl.java
```
