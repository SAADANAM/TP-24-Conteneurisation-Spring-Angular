import { Component, OnInit } from '@angular/core';
import { MenuItem } from "primeng/api";
import { Router } from "@angular/router";

// Navigation bar component
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  menuItems: MenuItem[] = [];

  constructor(private routerService: Router) { }

  // Navigates to the specified route path
  navigateTo(routePath: string) {
    this.routerService.navigate([routePath]);
  }

  ngOnInit() {
    // Initialize navigation menu items
    this.menuItems = [
      {
        label: 'Devices',
        icon: 'pi pi-fw pi-slack',
        command: () => this.navigateTo('/Devices'),
      },
      {
        label: 'Categories',
        icon: 'pi pi-fw pi-ticket',
        command: () => this.navigateTo('/category'),
      },
    ];
  }
}
