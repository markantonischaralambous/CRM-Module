import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ClientService, Client, ClientStatus } from '../../services/client';
import { AccountManagerService, AccountManager } from '../../services/account-manager.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule,
    MatChipsModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './clients.html',
  styleUrl: './clients.scss'
})
export class ClientsComponent implements OnInit {
  clients: Client[] = [];
  accountManagers: AccountManager[] = [];
  selectedClient: Client | null = null;
  isEditing = false;
  searchTerm: string = '';
  statusFilter: string = 'All';
  isLoading = false;
  isSaving = false;
  displayedColumns = ['fullName', 'companyName', 'status', 'accountManager', 'actions'];

  newClient: Partial<Client> = {
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    status: ClientStatus.Pending,
    accountManagerId: undefined,
    notes: ''
  };

  constructor(
    private clientService: ClientService,
    private accountManagerService: AccountManagerService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadClients();
    this.loadAccountManagers();
  }

  loadClients(): void {
    this.isLoading = true;
    this.clientService.getAll().subscribe({
      next: data => {
        this.clients = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.showNotification('Failed to load clients', true);
        this.cdr.detectChanges();
      }
    });
  }

  loadAccountManagers(): void {
    this.accountManagerService.getAll().subscribe(data => {
      this.accountManagers = data;
      this.cdr.detectChanges();
    });
  }

  createClient(): void {
    this.isSaving = true;
    this.clientService.create(this.newClient).subscribe({
      next: () => {
        this.loadClients();
        this.resetForm();
        this.isSaving = false;
        this.showNotification('Client created successfully');
      },
      error: () => {
        this.isSaving = false;
        this.showNotification('Failed to create client', true);
      }
    });
  }
  selectClient(client: Client): void {
    this.selectedClient = { ...client };
    this.isEditing = true;
  }

  updateClient(): void {
    if (!this.selectedClient) return;
    this.isSaving = true;
    this.clientService.update(this.selectedClient.id, this.selectedClient).subscribe({
      next: () => {
        this.loadClients();
        this.isEditing = false;
        this.selectedClient = null;
        this.isSaving = false;
        this.showNotification('Client updated successfully');
      },
      error: () => {
        this.isSaving = false;
        this.showNotification('Failed to update client', true);
      }
    });
  }

  deleteClient(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Delete Client',
        message: 'Are you sure you want to delete this client? This cannot be undone.'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.clientService.delete(id).subscribe({
          next: () => {
            this.loadClients();
            this.showNotification('Client deleted successfully');
          },
          error: () => this.showNotification('Failed to delete client', true)
        });
      }
    });
  }

  resetForm(): void {
    this.newClient = {
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      status: ClientStatus.Pending,
      accountManagerId: undefined,
      notes: ''
    };
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedClient = null;
  }

  getStatusLabel(status: ClientStatus): string {
    return ClientStatus[status];
  }

  viewClient(id: number): void {
    this.router.navigate(['/clients', id]);
  }

  get filteredClients(): Client[] {
  let filtered = this.clients;

  // status filter
  if (this.statusFilter !== 'All') {
    filtered = filtered.filter(c =>
      this.getStatusLabel(c.status) === this.statusFilter
    );
  }

  // search filter
  if (this.searchTerm) {
    const term = this.searchTerm.toLowerCase();
    filtered = filtered.filter(c =>
      c.fullName.toLowerCase().includes(term) ||
      c.companyName.toLowerCase().includes(term)
    );
  }

  return filtered;
  }

  // stats
  get totalClients(): number {
    return this.clients.length;
  }

  get activeCount(): number {
    return this.clients.filter(c => c.status === 0).length;
  }

  get pendingCount(): number {
    return this.clients.filter(c => c.status === 1).length;
  }

  get inactiveCount(): number {
    return this.clients.filter(c => c.status === 2).length;
  }

  // update status
  updateStatus(client: Client, newStatus: number): void {
    const updated = { ...client, status: newStatus };
    this.clientService.update(client.id, updated).subscribe({
      next: () => {
        client.status = newStatus;
        this.cdr.detectChanges();
        this.showNotification('Status updated');
      },
      error: () => this.showNotification('Failed to update status', true)
    });
  }

  // snack bar
  showNotification(message: string, isError = false): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      panelClass: isError ? ['snack-error'] : ['snack-success']
    });
  }

}