import {Component, Input, OnInit, ViewEncapsulation} from '@angular/core';
import {FormGeneratorElModel} from "../form-generator.model";
import {FormControl} from "@angular/forms";
import {DcFormGeneratorHintComponent} from "../dc-form-generator-hint/dc-form-generator-hint.component";
import {CommonModule, NgIf} from "@angular/common";
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { OdcpTranslatePipe } from '@open-dcp/angular-basic-components';

@Component({
  selector: 'odcp-fg-description',
  standalone: true,
  templateUrl: './dc-form-generator-description.component.html',
  styleUrls: [],
  imports: [
    CommonModule,
    DcFormGeneratorHintComponent,
    MatSlideToggleModule,
    NgIf,
    OdcpTranslatePipe,
  ],
  encapsulation: ViewEncapsulation.None
})
export class DcFormGeneratorDescriptionComponent implements OnInit {
  @Input({ required: true }) formEl!: FormGeneratorElModel;

  @Input() control!: FormControl;

  fieldRequired: boolean = false;

  disabledByUser: boolean = false;

  isDisabledByDefault: boolean = false;

  showToogleSwitch: boolean = false;

  constructor() {
  }

  ngOnInit() {
    this.fieldRequired = this.formEl?.FieldValidations?.some(fieldValidation => 
      fieldValidation.Type === 'Required'
    );
    if (this.formEl.FieldSettings?.IsDisabledByDefault || 
        this.formEl.FieldSettings?.IsUserDisableable) {
        this.showToogleSwitch = true;

      if (this.formEl.FieldSettings?.IsDisabledByDefault) {
        this.isDisabledByDefault = true;
        this.control.disable();
      }
    }
  }

  onToggle(e: MatSlideToggleChange) {
    if (e.checked) {
      this.disabledByUser = true;
      this.control.disable();
      return;
    }

    this.disabledByUser = false;
    this.control.enable();
  }
}
