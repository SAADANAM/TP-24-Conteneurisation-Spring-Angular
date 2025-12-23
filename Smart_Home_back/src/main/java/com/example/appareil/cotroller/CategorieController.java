package com.example.appareil.cotroller;

import com.example.appareil.entity.Categorie;
import com.example.appareil.service.CategorieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

// REST controller for category management endpoints
@RestController
@RequestMapping("/api/controller/categorie")
@CrossOrigin
public class CategorieController {

    @Autowired
    private CategorieService categorieService;

    // Retrieves all available categories
    @GetMapping("/")
    public List<Categorie> findAll() {
        return categorieService.findAll();
    }

    // Creates a new category record
    @PostMapping("/")
    public Categorie save(@RequestBody Categorie categoryData) {
        return categorieService.save(categoryData);
    }

    // Fetches a category by its unique identifier
    @GetMapping("/id/{id}")
    public Optional<Categorie> findById(@PathVariable Long id) {
        return categorieService.findById(id);
    }

    // Deletes a category from the database
    @DeleteMapping("/id/{id}")
    public void deleteById(@PathVariable Long id) {
        categorieService.deleteById(id);
    }

    // Updates category information
    @PutMapping("/id/{id}")
    public void update(@PathVariable Long id, @RequestBody Categorie categoryInfo) {
        categorieService.update(id, categoryInfo);
    }

}
