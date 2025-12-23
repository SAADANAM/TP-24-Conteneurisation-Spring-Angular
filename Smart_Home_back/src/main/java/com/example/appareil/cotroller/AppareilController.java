package com.example.appareil.cotroller;

import com.example.appareil.entity.Appareil;
import com.example.appareil.service.AppareilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

// REST controller handling device-related API requests
@RestController
@RequestMapping("/api/controller/appareil")
@CrossOrigin
public class AppareilController {

    @Autowired
    private AppareilService appareilService;

    // Creates a new device entry
    @PostMapping("/")
    public Appareil save(@RequestBody Appareil deviceData) {
        return appareilService.save(deviceData);
    }

    // Retrieves a device by its identifier
    @GetMapping("/id/{id}")
    public Optional<Appareil> findById(@PathVariable Long id) {
        return appareilService.findById(id);
    }

    // Removes a device by its identifier
    @DeleteMapping("/id/{id}")
    public void deleteById(@PathVariable Long id) {
        appareilService.deleteById(id);
    }

    // Fetches all devices from the database
    @GetMapping("/")
    public List<Appareil> findAll() {
        return appareilService.findAll();
    }

    // Updates an existing device record
    @PutMapping("/id/{id}")
    public void update(@PathVariable Long id, @RequestBody Appareil deviceInfo) {
        appareilService.update(id, deviceInfo);
    }

    // Updates the state of all devices at once
    @GetMapping("/update/state/{state}")
    public void updateAll(@PathVariable boolean state) {
        appareilService.updateAll(state);
    }

}
