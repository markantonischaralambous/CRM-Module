import { Routes } from '@angular/router';
import { AccountManagersComponent } from './components/account-managers/account-managers';
import { ClientsComponent } from './components/clients/clients';
import { ClientDetailComponent } from './components/client-detail/client-detail';

export const routes: Routes = [
    { path: 'account-managers', component: AccountManagersComponent },
    { path: 'clients', component: ClientsComponent },
    { path: 'clients/:id', component: ClientDetailComponent }
];
