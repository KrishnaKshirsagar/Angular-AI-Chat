import { Component } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ChatComponent } from '../chat-component/chat-component';
import { SidebarComponent } from '../sidebar-component/sidebar-component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-layout',
  templateUrl: './layout-component.html',
  styleUrls: ['./layout-component.scss'],
  imports: [
    SidebarComponent,
    ChatComponent,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    CommonModule,
  ],
})
export class LayoutComponent {
  isSidebarOpen = true;
  isMobile = false;

  constructor() {
    this.isMobile = window.innerWidth <= 768;
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
      this.isSidebarOpen = !this.isMobile;
    });
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}
