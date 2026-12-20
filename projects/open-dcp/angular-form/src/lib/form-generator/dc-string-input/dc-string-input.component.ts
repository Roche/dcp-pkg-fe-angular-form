import {Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewEncapsulation,} from '@angular/core';
import { FormGeneratorElModel} from "../form-generator.model";
import {AbstractControl, ReactiveFormsModule, UntypedFormControl} from "@angular/forms";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {OdcpTranslatePipe} from "@open-dcp/angular-basic-components";
import {MatInput} from "@angular/material/input";
import {DcFormGeneratorErrorComponent} from "../dc-form-generator-error/dc-form-generator-error.component";
import {NgIf} from "@angular/common";
import {DataLoaderClass} from "../helpers/DataLoader.class";
import {DataLoadingWatcherService} from "../helpers/DataLoadingWatcher.service";
import {DcHttp} from "@open-dcp/angular-services";
import { DcFormGeneratorDescriptionComponent } from '../dc-fg-description/dc-form-generator-description.component';

@Component({
  selector: 'odcp-fg-string-input',
  standalone: true,
  templateUrl: './dc-string-input.component.html',
  styleUrls: [],
  imports: [
    MatFormField,
    OdcpTranslatePipe,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    DcFormGeneratorErrorComponent,
    DcFormGeneratorDescriptionComponent,
    MatError,
    NgIf
  ],
  encapsulation: ViewEncapsulation.None
})
export class DcStringInputComponent extends DataLoaderClass implements OnInit, OnDestroy, OnChanges {

  @Input({ required: true }) override formEl!: FormGeneratorElModel;

  @Input({ required: true }) override control!: UntypedFormControl | AbstractControl;

  @Input() override parentIsVisible: boolean = true;

  get formControl(): UntypedFormControl {
    return this.control as UntypedFormControl;
  }

  constructor(
    _http: DcHttp,
    _dataLoadingWatcher: DataLoadingWatcherService
  ) {
    super(_http, _dataLoadingWatcher);
  }

  override ngOnInit() {
    super.ngOnInit();
  }

  override ngOnDestroy() {
    super.ngOnDestroy();
  }

  override ngOnChanges(changes: SimpleChanges) {
    super.ngOnChanges(changes);
  }
}
