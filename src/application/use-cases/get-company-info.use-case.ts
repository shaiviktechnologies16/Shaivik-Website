import { CompanyInfo } from "@/domain/entities/company";
import { CompanyRepository } from "@/domain/repositories/company-repository";

export class GetCompanyInfoUseCase {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async execute(): Promise<CompanyInfo> {
    return this.companyRepository.getCompanyInfo();
  }
}
