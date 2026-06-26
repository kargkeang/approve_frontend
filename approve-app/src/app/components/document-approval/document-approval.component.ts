import { Component, OnInit } from '@angular/core';
import { Document, DocumentStatus, ApproveRequest, RejectRequest } from '../../models/document.model';
import { DocumentService } from '../../services/document.service';

@Component({
  selector: 'app-document-approval',
  templateUrl: './document-approval.component.html',
  styleUrls: ['./document-approval.component.scss']
})
export class DocumentApprovalComponent implements OnInit {
  documents: Document[] = [];
  selectedIds: Set<number> = new Set();

  showApproveModal = false;
  showRejectModal = false;
  modalReason = '';
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private documentService: DocumentService) {}

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.documentService.getDocuments().subscribe({
      next: (data) => {
        this.documents = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง';
        this.isLoading = false;
      }
    });
  }

  toggleSelectAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.documents
        .filter(d => d.Status === 'รออนุมัติ')
        .forEach(d => this.selectedIds.add(d.Id));
    } else {
      this.selectedIds.clear();
    }
  }

  toggleSelect(id: number): void {
    if (this.selectedIds.has(id)) {
      this.selectedIds.delete(id);
    } else {
      this.selectedIds.add(id);
    }
  }

  isSelected(id: number): boolean {
    return this.selectedIds.has(id);
  }

  get hasSelection(): boolean {
    return this.selectedIds.size > 0;
  }

  get isAllSelected(): boolean {
    const pending = this.documents.filter(d => d.Status === 'รออนุมัติ');
    return pending.length > 0 && pending.every(d => this.selectedIds.has(d.Id));
  }

  openApproveModal(): void {
    if (!this.hasSelection) return;
    this.modalReason = '';
    this.showApproveModal = true;
  }

  openRejectModal(): void {
    if (!this.hasSelection) return;
    this.modalReason = '';
    this.showRejectModal = true;
  }

  closeModal(): void {
    this.showApproveModal = false;
    this.showRejectModal = false;
    this.modalReason = '';
  }

  confirmApprove(): void {
    const ids = Array.from(this.selectedIds);
    const reason = this.modalReason;

    // Optimistic update
    ids.forEach(id => {
      const index = this.documents.findIndex(d => d.Id === id);
      if (index !== -1) {
        this.documents[index] = { ...this.documents[index], Status: 'อนุมัติ', Reason: reason || null };
      }
    });

    this.selectedIds.clear();
    this.closeModal();
    this.isLoading = true;
    this.errorMessage = '';

    const request: ApproveRequest = { DocumentIds: ids, Reason: reason, UpdatedBy: 'System' };
    this.documentService.approveDocuments(request).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'อนุมัติสำเร็จ';
        setTimeout(() => { this.successMessage = ''; }, 3000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err?.error?.message || 'เกิดข้อผิดพลาดในการอนุมัติ';
        setTimeout(() => { this.errorMessage = ''; }, 5000);
        this.loadDocuments();
      }
    });
  }

  confirmReject(): void {
    const ids = Array.from(this.selectedIds);
    const reason = this.modalReason;

    // Optimistic update
    ids.forEach(id => {
      const index = this.documents.findIndex(d => d.Id === id);
      if (index !== -1) {
        this.documents[index] = { ...this.documents[index], Status: 'ไม่อนุมัติ', Reason: reason };
      }
    });

    this.selectedIds.clear();
    this.closeModal();
    this.isLoading = true;
    this.errorMessage = '';

    const request: RejectRequest = { DocumentIds: ids, Reason: reason, UpdatedBy: 'System' };
    this.documentService.rejectDocuments(request).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'ไม่อนุมัติสำเร็จ';
        setTimeout(() => { this.successMessage = ''; }, 3000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err?.error?.message || 'เกิดข้อผิดพลาดในการไม่อนุมัติ';
        setTimeout(() => { this.errorMessage = ''; }, 5000);
        this.loadDocuments();
      }
    });
  }

  getStatusClass(status: DocumentStatus): string {
    switch (status) {
      case 'รออนุมัติ': return 'badge-pending';
      case 'อนุมัติ': return 'badge-approved';
      case 'ไม่อนุมัติ': return 'badge-rejected';
    }
  }
}
