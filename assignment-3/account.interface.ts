export interface AccountBio {
  customerId: number;
  customerName: string;
  accountNo: string;
  balance: number;
  accountType: "savings" | "business" | "premium";
}
