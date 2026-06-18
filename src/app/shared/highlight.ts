import {
  Directive,
  ElementRef,
  Input,
  OnInit
} from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective
implements OnInit {

  @Input()
  appHighlight = false;

  constructor(
    private element: ElementRef
  ) {}

  ngOnInit(): void {

    if (this.appHighlight) {

      this.element.nativeElement.style.backgroundColor =
        'yellow';

      this.element.nativeElement.style.fontWeight =
        'bold';
    }

  }

}