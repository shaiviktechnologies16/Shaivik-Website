import { CompanyInfo } from "../entities/company";

export interface CompanyRepository {
  getCompanyInfo(): Promise<CompanyInfo>;
}
