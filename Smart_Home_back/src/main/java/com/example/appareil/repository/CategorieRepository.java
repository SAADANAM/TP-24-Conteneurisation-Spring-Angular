package com.example.appareil.repository;

import com.example.appareil.entity.Categorie;
import org.springframework.data.jpa.repository.JpaRepository;

// Data access interface for category entities
public interface CategorieRepository extends JpaRepository<Categorie, Long> {

}
