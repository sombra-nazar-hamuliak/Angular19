import { Component, HostListener, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, SidebarComponent, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  public isSidebarOpen = signal(false);
  private screenWidth = signal(window.innerWidth);

  ngOnInit() {
    this.recalculateProperties();
  }

  toggleSidebar() {
    this.isSidebarOpen.set(!this.isSidebarOpen());
  }

  @HostListener('window:resize')
  onResize() {
    this.recalculateProperties();
  }

  private recalculateProperties() {
    this.screenWidth.set(window.innerWidth);
    this.isSidebarOpen.set(this.screenWidth() >= 768);
  }
}
