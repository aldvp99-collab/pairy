# Getting Started

### Local PostgreSQL

The local profile connects to PostgreSQL through environment variables. Copy the
example files first; both `.env` and `application-local.properties` are ignored by
Git.

```bash
cp .env.example .env
cp src/main/resources/application-local.properties.example \
  src/main/resources/application-local.properties
```

Set the real database password in `.env`, export the variables, and start the
application with the local profile.

```bash
set -a
source .env
set +a
./gradlew bootRun --args='--spring.profiles.active=local'
```

Required local variables:

| Variable | Example |
|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/pairy` |
| `DB_USERNAME` | `pairy` |
| `DB_PASSWORD` | local PostgreSQL password |

Never commit the populated `.env` or `application-local.properties` file.

`set -a` exports variables loaded by `source .env` so the Gradle and Spring Boot
child processes can read them. `set +a` disables automatic exporting again.

The application is ready only after the log contains `Started BackendApplication`.
Keep `bootRun` running and verify health from another terminal.

```bash
curl http://localhost:8080/actuator/health
```

### Database Migrations

Flyway applies versioned migrations in order before Hibernate validates the
Entity mappings. The current migration chain is:

| Version | Purpose |
|---|---|
| `V1__init.sql` | Records the UUID/application-generation foundation decision |
| `V2__create_phone_verification.sql` | Creates the phone verification table and index |
| `V3__change_phone_hash_to_varchar.sql` | Aligns `phone_hash` with Hibernate `VARCHAR(64)` mapping |

Never edit, rename, or delete a versioned migration after it has been applied.
Flyway records its checksum in `flyway_schema_history`; use a new migration for
every schema correction so existing and newly created databases reach the same
final state.

### Reference Documentation

For further reference, please consider the following sections:

* [Official Gradle documentation](https://docs.gradle.org)
* [Spring Boot Gradle Plugin Reference Guide](https://docs.spring.io/spring-boot/4.1.0/gradle-plugin)
* [Create an OCI image](https://docs.spring.io/spring-boot/4.1.0/gradle-plugin/packaging-oci-image.html)
* [Spring Data JPA](https://docs.spring.io/spring-boot/4.1.0/reference/data/sql.html#data.sql.jpa-and-spring-data)
* [Spring Boot DevTools](https://docs.spring.io/spring-boot/4.1.0/reference/using/devtools.html)
* [Validation](https://docs.spring.io/spring-boot/4.1.0/reference/io/validation.html)
* [Spring Web](https://docs.spring.io/spring-boot/4.1.0/reference/web/servlet.html)

### Guides

The following guides illustrate how to use some features concretely:

* [Accessing Data with JPA](https://spring.io/guides/gs/accessing-data-jpa/)
* [Validation](https://spring.io/guides/gs/validating-form-input/)
* [Building a RESTful Web Service](https://spring.io/guides/gs/rest-service/)
* [Serving Web Content with Spring MVC](https://spring.io/guides/gs/serving-web-content/)
* [Building REST services with Spring](https://spring.io/guides/tutorials/rest/)

### Additional Links

These additional references should also help you:

* [Gradle Build Scans – insights for your project's build](https://scans.gradle.com#gradle)
