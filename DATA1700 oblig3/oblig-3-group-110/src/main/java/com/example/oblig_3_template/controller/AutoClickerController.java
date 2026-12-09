package com.example.oblig_3_template.controller;

import com.example.oblig_3_template.model.AutoClicker;
import com.example.oblig_3_template.repository.AutoClickerRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/autoclickers")
public class AutoClickerController {

    private final AutoClickerRepository repository;

    public AutoClickerController(AutoClickerRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<AutoClicker> getAllAutoClickers() {
        return repository.getAllAutoClicker();
    }

    @GetMapping("/{id}")
    public ResponseEntity<AutoClicker> getAutoClickerById(@PathVariable Long id) {
        Optional<AutoClicker> autoClicker = repository.getAutoClickerById(id);
        return autoClicker.map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<String> createAutoClicker(@RequestBody AutoClicker autoClicker) {
        repository.createAutoClicker(autoClicker);
        return ResponseEntity.ok("AutoClicker created successfully!");
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updateAutoClicker(@PathVariable Long id, @RequestBody AutoClicker autoClicker) {
        int updatedRows = repository.updateAutoClicker(id, autoClicker);
        if (updatedRows > 0) {
            return ResponseEntity.ok("AutoClicker updated successfully!");
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAutoCLicker(@PathVariable Long id) {
        repository.deleteAutoClicker(id);
        return ResponseEntity.ok("AutoClicker deleted successfully!");
    }
}