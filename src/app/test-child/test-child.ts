import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-test-child',
  imports: [],
  templateUrl: './test-child.html',
  styleUrl: './test-child.scss'
})
export class TestChild {

  @Input() message = '';

  @Output() sendMessage =
    new EventEmitter<string>();

  sendToParent() {
    this.sendMessage.emit(
      'Hello Parent, message from Child'
    );
  }
}