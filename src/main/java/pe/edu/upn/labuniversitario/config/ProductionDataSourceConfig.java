package pe.edu.upn.labuniversitario.config;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

import javax.sql.DataSource;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

@Configuration
@Profile("production")
public class ProductionDataSourceConfig {

    @Bean
    DataSource dataSource(@Value("${DATABASE_URL}") String databaseUrl) {
        URI uri = URI.create(databaseUrl);
        String userInfo = uri.getRawUserInfo();

        if (userInfo == null || uri.getHost() == null || uri.getPath().isBlank()) {
            throw new IllegalStateException("DATABASE_URL no tiene el formato PostgreSQL esperado");
        }

        String[] credentials = userInfo.split(":", 2);
        if (credentials.length != 2) {
            throw new IllegalStateException("DATABASE_URL no contiene credenciales válidas");
        }

        String jdbcUrl = "jdbc:postgresql://" + uri.getHost()
                + (uri.getPort() == -1 ? "" : ":" + uri.getPort())
                + uri.getPath();

        HikariConfig config = new HikariConfig();
        config.setJdbcUrl(jdbcUrl);
        config.setUsername(URLDecoder.decode(credentials[0], StandardCharsets.UTF_8));
        config.setPassword(URLDecoder.decode(credentials[1], StandardCharsets.UTF_8));
        config.setDriverClassName("org.postgresql.Driver");

        return new HikariDataSource(config);
    }
}
