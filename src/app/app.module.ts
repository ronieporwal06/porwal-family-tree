import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';

import { SharedLayoutModule } from './shared-layout/shared-layout.module';

// STARTS: Lazy Load or Common Components/Module
import { AppComponent } from './app.component';
import { NotFoundComponent } from './theme/not-found/not-found.component';

@NgModule({
	declarations: [
		AppComponent,
		NotFoundComponent
	],
	imports: [
		BrowserModule,
		AppRoutingModule,
		SharedLayoutModule
	],
	providers: [],
	bootstrap: [AppComponent]
})
export class AppModule { }
