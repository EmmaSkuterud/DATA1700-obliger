package com.example.oblig_3_template.controller;

import com.example.oblig_3_template.model.Upgrade;
import com.example.oblig_3_template.repository.UpgradeRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/upgrades")
public class UpgradeController {

    private final UpgradeRepository repository;

    public UpgradeController(UpgradeRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Upgrade> getAllUpgrade() {
        return repository.getAllUpgrade();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Upgrade> getUpgradeById(@PathVariable Long id) {
        Optional<Upgrade> upgrade = repository.getUpgradeById(id);
        return upgrade.map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<String> createUpgrade(@RequestBody Upgrade upgrade) {
        repository.createUpgrade(upgrade);
        return ResponseEntity.ok("Upgrade created successfully!");
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updateUpgrade(@PathVariable Long id, @RequestBody Upgrade upgrade) {
        int updatedRows = repository.updateUpgrade(id, upgrade);
        if (updatedRows > 0) {
            return ResponseEntity.ok("Upgrade updated successfully!");
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteUpgrade(@PathVariable Long id) {
        repository.deleteUpgrade(id);
        return ResponseEntity.ok("Upgrade deleted successfully!");
    }
}