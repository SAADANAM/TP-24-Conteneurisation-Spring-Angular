import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Categorie } from "../model/Categorie";
import { environment } from "../../../environments/environment";

// Service for handling category-related API operations
@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  // API endpoint for category operations
  categoryEndpoint = environment.URL + 'categorie';

  constructor(private httpClient: HttpClient) { }

  // Retrieves all categories from the backend
  findAll(): Observable<Categorie[]> {
    return this.httpClient.get<Categorie[]>(`${this.categoryEndpoint}/`);
  }

  // Persists a new category to the database
  saveCategory(categoryData: Categorie): Observable<Categorie> {
    return this.httpClient.post<Categorie>(`${this.categoryEndpoint}/`, categoryData);
  }

  // Removes a category by its identifier
  deleteCategorie(categoryId: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.categoryEndpoint}/id/${categoryId}`);
  }

  // Updates an existing category record
  updateCategorie(categoryId: number, categoryUpdate: { label: string }): Observable<Categorie> {
    return this.httpClient.put<Categorie>(`${this.categoryEndpoint}/id/${categoryId}`, categoryUpdate);
  }

}
