export interface FinancialSummaryChangeModel {
  percentage: number;
  trend: string;
}

export interface TotalAmountModel {
  amount: number;
  currency: string;
  change: FinancialSummaryChangeModel;
}

export interface FinancialSummaryModel {
  totalBalance: TotalAmountModel;
  totalExpense: TotalAmountModel;
  totalSavings: TotalAmountModel;
  lastUpdated: string;
}

// Working Capital

export interface WorkingCapitalModel {
  period: string;
  currency: string;
  data: WorkingCapitalDataModel[];
  summary: WorkingCapitalSummaryModel;
}

export interface WorkingCapitalDataModel {
  month: string;
  income: number;
  expense: number;
  net: number;
}

export interface WorkingCapitalSummaryModel {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

// Wallet

export interface WalletModel {
  id: string;
  name: string;
  type: string;
  cardNumber: string;
  bank: string;
  network: string;
  expiryMonth: number;
  expiryYear: number;
  color: string;
  isDefault: boolean;
}

export interface WalletDataModel {
  cards: WalletModel[];
}

// Recent Transactions

export interface RecentTransactionsModel {
  id: string;
  name: string;
  business: string;
  image: string;
  type: string;
  amount: number;
  currency: string;
  date: string;
  status: string;
}

export interface RecentTransactionsSummaryModel {
  totalIncome: number;
  totalExpense: number;
  count: number;
}

export interface RecentTransactionsDataModel {
  transactions: RecentTransactionsModel[];
  summary: RecentTransactionsSummaryModel;
}

// Transfers Scheduled

export interface TransfersScheduledModel {
  id: string;
  name: string;
  image: string;
  date: string;
  amount: number;
  currency: string;
  status: string;
}

export interface TransfersScheduledSummaryModel {
  totalScheduledAmount: number;
  count: number;
}

export interface TransfersScheduledDataModel {
  transfers: TransfersScheduledModel[];
  summary: TransfersScheduledSummaryModel;
}
