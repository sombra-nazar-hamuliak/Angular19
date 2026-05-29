import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  imports: [RouterLink, RouterLinkActive, NgClass],
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  public isOpen = input.required<boolean>();
  public toggle = output<void>();

  public items = [
    { label: 'Home', icon: 'fas fa-home', route: '/dashboard/home' },
    { label: 'Gallery', icon: 'fas fa-images', route: '/dashboard/gallery' },
    { label: 'Products', icon: 'fas fa-box', route: '/dashboard/products' },
    { label: 'Settings', icon: 'fas fa-cog', route: '/dashboard/settings' },
  ];

  public toggleSidebar() {
    this.toggle.emit();
  }
}
