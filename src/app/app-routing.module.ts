import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { AccountComponent } from './components/account/account.component';
import { AuthGuard, AuthRedirectGuard } from './auth.guard';
import { MovieComponent } from './components/movie/movie.component';
import { ViewMovieComponent } from './components/view-movie/view-movie.component';
import { WatchedListComponent } from './components/watched-list/watched-list.component';
//const routes: Routes = [
//    { path: '', component: LoginComponent },
//  { path: ':role/home', component: HomeComponent },
//   { path: 'dashboard',component:DashboardComponent},
 //  { path: 'account',component:AccountComponent}
//];

const routes: Routes = [
  { path: '', component: LoginComponent, canActivate: [AuthRedirectGuard] },
  { path: ':role/home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'account', component: AccountComponent, canActivate: [AuthGuard] },
  { path: 'movie', component: MovieComponent, canActivate: [AuthGuard] },
  { path: 'movie/:id', component: ViewMovieComponent, canActivate: [AuthGuard] },
  { path: 'list', component: WatchedListComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
