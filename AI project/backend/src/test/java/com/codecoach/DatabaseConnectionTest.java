package com.codecoach;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
public class DatabaseConnectionTest {

    @Autowired(required = false)
    private DataSource dataSource;

    @Test
    public void testDatabaseConnection() throws Exception {
        assertNotNull(dataSource, "DataSource should be configured");
        try (Connection connection = dataSource.getConnection();
             Statement statement = connection.createStatement();
             ResultSet rs = statement.executeQuery("SELECT DATABASE(), 1")) {
            assertTrue(rs.next(), "Database query should return at least one row");
            String currentDb = rs.getString(1);
            System.out.println(">>> Successfully connected to MySQL database: " + currentDb + " <<<");
        }
    }
}
