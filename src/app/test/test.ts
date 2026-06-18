import {
  Component,
  viewChild,
  effect,
  signal
} from '@angular/core';
//import { TestChild } from '../test-child/test-child';
import { TestSignal } from './test-signal/test-signal';
import { TitleCasePipe } from '../shared/title-case-pipe';
import { HighlightDirective } from '../shared/highlight';

@Component({
  selector: 'app-test',
  imports: [TestSignal, TitleCasePipe, HighlightDirective],
  templateUrl: './test.html',
  styleUrl: './test.scss',
})
export class Test {

 parentMessage = 'Hello Child';

  userName = 'Testname';

   name = 'test name example';

  childResponse = '';

  childComp = viewChild(TestSignal);

 childMessage = '';

  numbers = signal(
    Array(5)
      .fill(0)
      .map((_, index) => index + 1)
  );

   employees = signal(
    Array.from(
      { length: 5 },
      (_, index) => ({
        id: index + 1,
        name: `employee ${index + 1}`,
        salary: (index + 1) * 10000
      })
    )
  );

  constructor() {

    effect(() => {

      const child = this.childComp();

      if (child) {

        console.log(
          'Current Child Count:',
          child.count()
        );

      }

    });

  }

receiveMessage(msg: string) {

    this.childResponse = msg;

  }

  increaseFromParent() {

    this.childComp()?.increment();

  }

}
