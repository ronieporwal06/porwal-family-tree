import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SharedLayoutModule } from '../shared-layout/shared-layout.module';

// STARTS: Lazy Load or Common Module
import { ThemeComponent } from './theme.component';
import { LandingComponent } from './landing/landing.component';

const commonThemeRoutes: Routes = [
	{
		path: '',
		component: LandingComponent
	},
	{
		path: 'porwal-legacy',
		loadChildren: () => import('./family-history/family-history.module').then(m => m.FamilyHistoryModule)
	},
];

const routes: Routes = [
	{
		path: "",
		component: ThemeComponent,
		children: commonThemeRoutes
	}
];

@NgModule({
	declarations: [
		ThemeComponent,
		LandingComponent
	],
	imports: [
		CommonModule,
		RouterModule.forChild(routes),
		SharedLayoutModule
	]
})
export class ThemeModule { }
