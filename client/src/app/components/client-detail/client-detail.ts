import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService, Client, ClientStatus } from '../../services/client';
import { AccountManagerService, AccountManager } from '../../services/account-manager.service';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-client-detail',
  standalone: true,
  imports: [
    FormsModule,
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './client-detail.html',
  styleUrl: './client-detail.scss'
})
export class ClientDetailComponent implements OnInit {
  client: Client | null = null;
  editedClient: Client | null = null;
  isEditing = false;
  isLoading = false;
  isSaving = false;
  accountManagers: AccountManager[] = [];

  constructor(
    private clientService: ClientService,
    private accountManagerService: AccountManagerService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.isLoading = true;
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.clientService.getById(id).subscribe({
      next: data => {
        this.client = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.showNotification('Failed to load client', true);
        this.cdr.detectChanges();
      }
    });
    this.loadAccountManagers();
  }

  loadAccountManagers(): void {
    this.accountManagerService.getAll().subscribe(data => {
      this.accountManagers = data;
      this.cdr.detectChanges();
    });
  }

  startEdit(): void {
    this.editedClient = { ...this.client! };
    this.isEditing = true;
  }

  saveEdit(): void {
    if (!this.editedClient) return;
    this.isSaving = true;
    this.clientService.update(this.editedClient.id, this.editedClient).subscribe({
      next: data => {
        this.client = data;
        this.isEditing = false;
        this.editedClient = null;
        this.isSaving = false;
        this.cdr.detectChanges();
        this.showNotification('Client updated successfully');
      },
      error: () => {
        this.isSaving = false;
        this.showNotification('Failed to update client', true);
      }
    });
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editedClient = null;
  }

  deleteClient(): void {
    if (!this.client) return;
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Delete Client',
        message: `Are you sure you want to delete ${this.client.fullName}? This cannot be undone.`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.clientService.delete(this.client!.id).subscribe({
          next: () => {
            this.showNotification('Client deleted successfully');
            this.router.navigate(['/clients']);
          },
          error: () => this.showNotification('Failed to delete client', true)
        });
      }
    });
  }

  getStatusLabel(status: ClientStatus): string {
    return ClientStatus[status];
  }

  goBack(): void {
    this.router.navigate(['/clients']);
  }

  showNotification(message: string, isError = false): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      panelClass: isError ? ['snack-error'] : ['snack-success']
    });
  }
}