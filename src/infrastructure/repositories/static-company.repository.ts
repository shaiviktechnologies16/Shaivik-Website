import { CompanyInfo } from "@/domain/entities/company";
import { CompanyRepository } from "@/domain/repositories/company-repository";
import { SITE_CONFIG } from "@/core/config/site.config";

export class StaticCompanyRepository implements CompanyRepository {
  async getCompanyInfo(): Promise<CompanyInfo> {
    return {
      name: SITE_CONFIG.name,
      domain: SITE_CONFIG.domain,
      description: SITE_CONFIG.description,
      foundationStatus: "Website foundation initialized.",
    };
  }
}
