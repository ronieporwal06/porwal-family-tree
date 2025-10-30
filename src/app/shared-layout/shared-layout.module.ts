import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SharedLayoutComponent } from './shared-layout.component';
import { HeaderComponent } from './header/header.component';

const componentList: Array<any> = [
	SharedLayoutComponent, HeaderComponent
];

@NgModule({
	declarations: componentList,
	exports: componentList,
	imports: [
		CommonModule,
		RouterModule
	]
})
export class SharedLayoutModule { }
