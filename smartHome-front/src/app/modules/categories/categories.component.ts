import { Component, OnInit } from '@angular/core';
import { Categorie } from "../../controller/model/Categorie";
import { CategorieService } from "../../controller/service/categorie.service";

// Component for managing device categories
@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  categoryList: Categorie[] = [];
  displaySaveDialog = false;
  displayUpdateDialog = false;

  newCategoryData: Categorie = {
    id: 0,
    label: '',
  };
  selectedCategoryData: Categorie = { id: 0, label: '' };

  constructor(private categoryService: CategorieService) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  // Fetches all categories from the backend
  loadCategories(): void {
    this.categoryService.findAll().subscribe(
      (responseData) => {
        this.categoryList = responseData;
      },
      (errorResponse) => {
        console.error('Error fetching categories:', errorResponse);
      }
    );
  }

  /************************ Save Dialog Methods ***********************/

  // Opens the dialog for adding a new category
  openSaveDialog(): void {
    this.displaySaveDialog = true;
  }

  // Opens the dialog for updating an existing category
  openUpdateDialog(categoryData: Categorie): void {
    // Set the selected category for update
    this.selectedCategoryData = { ...categoryData };
    // Open the update dialog
    this.displayUpdateDialog = true;
  }

  /************************ Category Save Operations ***********************/

  // Persists a new category to the database
  saveCategorie(): void {
    this.categoryService.saveCategory(this.newCategoryData).subscribe(
      (savedCategory) => {
        console.log("saved cat", savedCategory);
        this.displaySaveDialog = false;
        this.loadCategories();
      },
      (errorResponse) => {
        console.error('Error saving cat:', errorResponse);
      }
    );
  }

  /************************ Category Delete Operations ***********************/

  // Removes a category from the database
  daleteCategorie(categoryId: number): void {
    this.categoryService.deleteCategorie(categoryId).subscribe(
      () => {
        this.loadCategories();
      },
      (errorResponse) => {
        console.log("id", categoryId);
        console.error('Error deleting cat:', errorResponse);
      }
    );
  }

  // Updates an existing category record
  updateCategorie(): void {
    this.categoryService.updateCategorie(this.selectedCategoryData.id, { label: this.selectedCategoryData.label }).subscribe(
      () => {
        console.log("Category updated successfully");
        this.displayUpdateDialog = false;
        this.loadCategories();
      },
      (errorResponse) => {
        console.error('Error updating category:', errorResponse);
      }
    );
  }

}
