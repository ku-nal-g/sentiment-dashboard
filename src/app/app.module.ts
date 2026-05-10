import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgApexchartsModule } from "ng-apexcharts";
import { AngularD3CloudModule } from 'angular-d3-cloud'


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { TranscriptComponent } from './components/transcript/transcript.component';
import { AnalysisContentComponent } from './components/analysis-content/analysis-content.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    TranscriptComponent,
    AnalysisContentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    NgApexchartsModule,
    AngularD3CloudModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
