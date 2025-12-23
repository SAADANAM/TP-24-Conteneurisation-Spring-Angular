package com.example.appareil.service;

import com.example.appareil.entity.Appareil;
import com.example.appareil.entity.Categorie;
import com.example.appareil.repository.AppareilRepository;
import com.example.appareil.repository.CategorieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.rest.webmvc.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

// Service layer for device business logic
@Service
public class AppareilService {

    @Autowired
    private AppareilRepository appareilRepository;

    @Autowired
    private CategorieRepository categorieRepository;

    // Persists a new device to the database
    public Appareil save(Appareil deviceData) {
        Optional<Categorie> categoryResult = categorieRepository.findById(deviceData.getCategorie().getId());
        if (categoryResult.isEmpty()) {
            throw new RuntimeException("Category not found.");
        }
        deviceData.setCategorie(categoryResult.get());
        return appareilRepository.save(deviceData);
    }

    // Retrieves a device by its unique identifier
    public Optional<Appareil> findById(Long deviceId) {
        return appareilRepository.findById(deviceId);
    }

    // Removes a device from the database
    public void deleteById(Long deviceId) {
        appareilRepository.deleteById(deviceId);
    }

    // Fetches all devices from the database
    public List<Appareil> findAll() {
        return appareilRepository.findAll();
    }

    // Updates an existing device record
    public void update(Long deviceId, Appareil deviceInfo) {
        Appareil existingDevice = appareilRepository.findById(deviceId)
                .orElseThrow(() -> new ResourceNotFoundException("app not found with id " + deviceId));
        existingDevice.setState(deviceInfo.isState());
        appareilRepository.save(existingDevice);
    }

    // Updates all device states at once
    public void updateAll(boolean newState) {
        List<Appareil> deviceList = appareilRepository.findAll();
        deviceList.forEach(device -> device.setState(newState));
        appareilRepository.saveAll(deviceList);
    }

}
