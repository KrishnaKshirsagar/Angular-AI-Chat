import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  templateUrl: './sidebar-component.html',
  styleUrls: ['./sidebar-component.scss'],
  imports: [MatListModule, MatIconModule, MatButtonModule],
})
export class SidebarComponent {
  chatHistory = [{ title: 'Session 1' }, { title: 'Session 2' }];
}
