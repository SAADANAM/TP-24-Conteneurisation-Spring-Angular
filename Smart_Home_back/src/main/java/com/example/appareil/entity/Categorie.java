package com.example.appareil.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

// Entity representing a device category
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Categorie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String label;

    // Collection of devices belonging to this category
    @OneToMany(targetEntity = Appareil.class, mappedBy = "categorie", fetch = FetchType.EAGER)
    @JsonIgnoreProperties({ "categorie" })
    List<Appareil> appareilList;

}
