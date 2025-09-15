import { Component } from '@angular/core';
import { ModalComponent } from './component/modal/modal.component';

@Component({
  selector: 'app-home',
  imports: [
    ModalComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  showModal = false;

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
}
