export type DocumentStatus = 'รออนุมัติ' | 'อนุมัติ' | 'ไม่อนุมัติ';

export interface Document {
  Id: number;
  DocumentName: string;
  DocumentCode: string;
  Status: DocumentStatus;
  Reason: string | null;
  UpdatedBy: string | null;
  UpdatedAt: string | null;
}

export interface ApproveRequest {
  DocumentIds: number[];
  Reason?: string;
  UpdatedBy?: string;
}

export interface RejectRequest {
  DocumentIds: number[];
  Reason: string;
  UpdatedBy?: string;
}
