package com.example.appareil.service;

import com.example.appareil.entity.Appareil;
import com.example.appareil.entity.Categorie;
import com.example.appareil.repository.CategorieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.rest.webmvc.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

// Service layer for category business logic
@Service
public class CategorieService {

    @Autowired
    private CategorieRepository categorieRepository;

    // Fetches all categories from the database
    public List<Categorie> findAll() {
        return categorieRepository.findAll();
    }

    // Persists a new category to the database
    public Categorie save(Categorie categoryData) {
        return categorieRepository.save(categoryData);
    }

    // Retrieves a category by its unique identifier
    public Optional<Categorie> findById(Long categoryId) {
        return categorieRepository.findById(categoryId);
    }

    // Removes a category from the database
    public void deleteById(Long categoryId) {
        categorieRepository.deleteById(categoryId);
    }

    // Updates an existing category record
    public void update(Long categoryId, Categorie categoryInfo) {
        Categorie existingCategory = categorieRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("cat not found with id " + categoryId));
        existingCategory.setLabel(categoryInfo.getLabel());
        categorieRepository.save(existingCategory);
    }

}
