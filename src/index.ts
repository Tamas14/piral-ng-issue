import {defineNgModule} from 'piral-ng/convert';
import {AppModule} from './app/app-module';

export function setup() {
  defineNgModule(AppModule);
}
