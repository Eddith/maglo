import {
  FinancialSummaryModel,
  RecentTransactionsDataModel,
  WalletDataModel,
  WorkingCapitalModel,
  TransfersScheduledDataModel,
} from "./model";

export interface FinancialSummaryDTO {
  success: boolean;
  message: string;
  data: FinancialSummaryModel;
}

export interface WorkingCapitalDTO {
  success: boolean;
  message: string;
  data: WorkingCapitalModel;
}

export interface WalletDTO {
  success: boolean;
  message: string;
  data: WalletDataModel;
}

export interface RecentTransactionsDTO {
  success: boolean;
  message: string;
  data: RecentTransactionsDataModel;
}

export interface TransfersScheduledDTO {
  success: boolean;
  message: string;
  data: TransfersScheduledDataModel;
}
