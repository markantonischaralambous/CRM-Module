import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AccountManagerService, AccountManager } from '../../services/account-manager.service';

@Component({
  selector: 'app-account-managers',
  standalone: true,
  imports: [],
  templateUrl: './account-managers.html',
  styleUrl: './account-managers.scss',
})
export class AccountManagersComponent implements OnInit {
  accountManagers: AccountManager[] = [];

  constructor(private accountManagerService: AccountManagerService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.accountManagerService.getAll().subscribe(data => {
      console.log(data);
      this.accountManagers = data;
      this.cdr.detectChanges(); 
    });
  }
}
