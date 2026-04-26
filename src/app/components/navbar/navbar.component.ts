import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Input() selectedPage: string = 'home';
  @Output() navEvent = new EventEmitter<string>();

  changePage(pageName: string): void {
    this.navEvent.emit(pageName);
  }
}
