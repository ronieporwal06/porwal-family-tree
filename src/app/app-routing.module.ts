import { NgModule } from '@angular/core';
import { Routes, RouterModule, PreloadAllModules } from '@angular/router';
import { SharedLayoutComponent } from './shared-layout/shared-layout.component';
import { NotFoundComponent } from './theme/not-found/not-found.component';

const commonRoutes: Routes = [
	{
		path: '',
		loadChildren: () => import('./theme/theme.module').then(m => m.ThemeModule)
	},
];

const routes: Routes = [
	{
		path: "",
		component: SharedLayoutComponent,
		canActivate: [],
		children: commonRoutes
	},
	{
		path: '**',
		canActivate: [],
		component: NotFoundComponent
	},
];

@NgModule({
	imports: [RouterModule.forRoot(routes, {
		preloadingStrategy: PreloadAllModules,
		initialNavigation: 'enabled',
		scrollPositionRestoration: 'enabled',
		relativeLinkResolution: 'legacy'
	})],
	exports: [RouterModule]
})
export class AppRoutingModule { }
