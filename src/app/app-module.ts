import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AppComponent} from './app';
import {SharedModule} from 'piral-ng/common';

@NgModule({
  declarations: [AppComponent],
  imports: [
    CommonModule,
    SharedModule
  ]
})
export class AppModule {
}
