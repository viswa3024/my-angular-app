import {
  Component,
  signal,
  computed,
  effect,
  input,
  output,
  linkedSignal
} from '@angular/core';

@Component({
  selector: 'app-test-signal',
  templateUrl: './test-signal.html'
})
export class TestSignal {

  // Parent -> Child
  userName = input<string>();

  // Child -> Parent
  userChanged = output<string>();

  // Signal
  count = signal(0);

  // Computed Signal
  doubleCount = computed(() => this.count() * 2);

  // Linked Signal
  status = linkedSignal(() =>
    this.count() > 5 ? 'High' : 'Low'
  );

  constructor() {

    effect(() => {

      console.log(
        'Count Changed:',
        this.count()
      );

    });

  }

  increment() {
    this.count.update(v => v + 1);
  }

  sendData() {

    this.userChanged.emit(
      `Count Value: ${this.count()}`
    );

  }

}