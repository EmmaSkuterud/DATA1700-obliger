package com.example.oblig_3_template.repository;

import com.example.oblig_3_template.model.Upgrade;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class UpgradeRepository {

    private final JdbcTemplate jdbcTemplate;

    public UpgradeRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    protected static final RowMapper<Upgrade> upgradeRowMapper = (rs, rowNum) ->
        new Upgrade(
            rs.getInt("id"),
            rs.getString("name"),
            rs.getInt("cost"),
            rs.getString("title"),
            rs.getDouble("cps_multi"),
            rs.getDouble("click_multi")
        );

    public List<Upgrade> getAllUpgrade() {
        String sql = "SELECT * FROM upgrade";
        return jdbcTemplate.query(sql, upgradeRowMapper);
    }

    public Optional<Upgrade> getUpgradeById(Long id) {
        String sql = "SELECT * FROM upgrade WHERE id = ?";
        return jdbcTemplate.query(sql, upgradeRowMapper, id).stream().findFirst();
    }

    public void createUpgrade(Upgrade upgrade) {
        String sql = "INSERT INTO upgrade (id, name, cost, title, cps_multi, click_multi) VALUES (?, ?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, upgrade.getId(), upgrade.getName(), upgrade.getCost(), upgrade.getTitle(), upgrade.getCpsMulti(), upgrade.getClickMulti());
    }

    public int updateUpgrade(Long id, Upgrade upgrade) {
        String sql = "UPDATE upgrade SET name = ?, cost = ?, title = ?, cps_multi = ?, click_multi = ? WHERE id = ?";
        return jdbcTemplate.update(sql, upgrade.getName(), upgrade.getCost(), upgrade.getTitle(), upgrade.getCpsMulti(), upgrade.getClickMulti(), id);
    }

    public void deleteUpgrade(Long id) {
        String sql = "DELETE FROM upgrade WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }
}