import { Routes } from '@angular/router';
import { ProdListsComponent } from './prod-lists/prod-lists.component';
import { ViewDetailsComponent } from './view-details/view-details.component';

export const routes: Routes = [
    {
        path: 'products',
        component: ProdListsComponent,
        children: [
            {
                path: ':id',
                children:[
                    {path: 'view', component:ViewDetailsComponent}
                ]
            }
        ]
    }
];
