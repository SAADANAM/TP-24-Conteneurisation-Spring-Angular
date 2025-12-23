import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Appareil } from "../model/Appareil";
import { Categorie } from "../model/Categorie";
import { environment } from "../../../environments/environment";

// Service for handling device-related API operations
@Injectable({
  providedIn: 'root'
})
export class AppareilsService {
  // API endpoint for category operations
  categoryEndpoint = environment.URL + "categorie";
  // API endpoint for device operations
  deviceEndpoint = environment.URL + 'appareil';

  constructor(private httpClient: HttpClient) {
  }

  // Retrieves all devices from the backend
  findAll(): Observable<Appareil[]> {
    return this.httpClient.get<Appareil[]>(`${this.deviceEndpoint}/`);
  }

  // Fetches all available categories
  getCategories(): Observable<Categorie[]> {
    return this.httpClient.get<Categorie[]>(`${this.categoryEndpoint}/`);
  }

  // Persists a new device to the database
  saveAppareil(deviceData: Appareil): Observable<Appareil> {
    return this.httpClient.post<Appareil>(`${this.deviceEndpoint}/`, deviceData);
  }

  // Removes a device by its identifier
  deleteAppareil(deviceId: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.deviceEndpoint}/id/${deviceId}`);
  }

  // Updates an existing device record
  updateAppareil(deviceId: any, deviceData: any): Observable<Appareil> {
    return this.httpClient.put<Appareil>(`${this.deviceEndpoint}/id/${deviceId}`, deviceData);
  }

  // Toggles the state of all devices
  switchState(newState: boolean): Observable<void> {
    return this.httpClient.get<void>(`${this.deviceEndpoint}/update/state/${newState}`);
  }

}
