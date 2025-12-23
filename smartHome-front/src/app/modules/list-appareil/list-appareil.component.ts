import { Component, OnInit } from '@angular/core';
import { AppareilsService } from '../../controller/service/appareils.service';
import { Appareil } from "../../controller/model/Appareil";
import { Categorie } from "../../controller/model/Categorie";
import { MessageService } from 'primeng/api';
import { compareWithIds } from "../../controller/utils/global-method";

// Component for displaying and managing the list of devices
@Component({
  selector: 'app-list-appareil',
  templateUrl: './list-appareil.component.html',
})
export class ListAppareilComponent implements OnInit {
  displaySaveDialog = false;
  deviceList: Appareil[] = [];
  categoryList: Categorie[] = [];

  newDeviceData: Appareil = new Appareil();

  constructor(private deviceService: AppareilsService, private toastService: MessageService) {
  }

  ngOnInit(): void {
    this.findAll();
    this.findAllCategories();
  }

  // Loads all devices from the backend
  findAll(): void {
    this.deviceService.findAll().subscribe(
      (responseData) => {
        this.deviceList = responseData;
      },
      (errorResponse) => {
        console.error(errorResponse);
      }
    );
  }

  // Loads all categories from the backend
  findAllCategories(): void {
    this.deviceService.getCategories().subscribe(
      (responseData) => {
        this.categoryList = responseData;
      },
      (errorResponse) => {
        console.error('Error fetching categories:', errorResponse);
      }
    );
  }

  // Opens the dialog for adding a new device
  openSaveDialog(): void {
    this.displaySaveDialog = true;
  }

  // Handles file selection for device photo
  onFileSelect(fileEvent: any): void {
    const selectedFile = fileEvent.files && fileEvent.files[0];
    if (selectedFile) {
      const fileReader = new FileReader();
      fileReader.onloadend = () => {
        if (typeof fileReader.result === 'string') {
          this.newDeviceData.photo = fileReader.result;
        }
      };
      fileReader.readAsDataURL(selectedFile);
    }
  }

  // Saves a new device to the database
  save(): void {
    console.log(this.newDeviceData)
    this.deviceService.saveAppareil(this.newDeviceData).subscribe(
      (savedDevice) => {
        this.deviceList.unshift({...savedDevice})
        this.displaySaveDialog = false
        this.showUpdateToast("Item added successfully ", "success", "done")
      },
      (errorResponse) => {
        this.showUpdateToast(errorResponse?.error?.message || "something went wrong", "error", "error")
      }
    );
  }

  // Displays a toast notification message
  private showUpdateToast(toastMessage: string, toastSeverity: string, toastSummary: string): void {
    this.toastService.add({severity: toastSeverity, summary: toastSummary, detail: toastMessage});
  }

  // Removes a device from the database
  delete(deviceId: any): void {
    this.deviceService.deleteAppareil(deviceId).subscribe(
      () => {
        this.findAll();
      },
      (errorResponse) => {
        console.log("id", deviceId);
        console.error('Error deleting appareil:', errorResponse);
      }
    );
  }

  // Updates the state of an existing device
  update(deviceData: Appareil): void {
    const deviceUpdate: { id?: number; state?: boolean } = {
      id: deviceData.id,
      state: deviceData.state,
    };
    this.deviceService.updateAppareil(deviceData.id, deviceUpdate).subscribe(
      (savedDevice) => {
        console.log(savedDevice)
      },
      (errorResponse) => {
        console.error(errorResponse);
      }
    );
  }

  // Toggles all devices on or off
  switch_on_or_off(deviceState: boolean): void {
    this.deviceService.switchState(deviceState).subscribe(
      () => {
        this.findAll();
      },
      (errorResponse) => {
        console.error(errorResponse);
      }
    );
  }

  protected readonly compareWithIds = compareWithIds;
}
