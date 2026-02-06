import { Component, OnInit } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html'
})
export class ReportComponent extends BaseCtl{

  constructor(public locator: ServiceLocatorService, public route: ActivatedRoute) {
  super(locator.endpoints.REPORT, locator, route);
 }


  populateForm(form, data) {
    form.id = data.id;
    form.reportName = data.reportName;
    form.generatedDate = data.generatedDate;
    form.generatedBy = data.generatedBy;
    form.reportStatus = data.reportStatus;
    console.log('Populated Form', form);
  }

  parseDate(dateString: string): Date {
    if (dateString) {
      return new Date(dateString);
    }
    return null;
  }
 
}
