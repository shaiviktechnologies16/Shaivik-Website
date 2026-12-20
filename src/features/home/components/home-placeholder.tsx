import { GetCompanyInfoUseCase } from "@/application/use-cases/get-company-info.use-case";
import { StaticCompanyRepository } from "@/infrastructure/repositories/static-company.repository";
import { AnimationTestSection } from "@/presentation/components/common/AnimationTestSection";

export async function HomePlaceholder() {
  const repository = new StaticCompanyRepository();
  const useCase = new GetCompanyInfoUseCase(repository);
  const companyInfo = await useCase.execute();

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-6 text-center pt-24">
      <h1 className="text-3xl font-bold tracking-wider text-white uppercase sm:text-4xl">
        {companyInfo.name}
      </h1>
      <p className="mt-4 text-base text-[var(--brand-muted)]">{companyInfo.foundationStatus}</p>

      {/* Temporary Animation Test Section for Phase 2 Validation */}
      <AnimationTestSection />
    </main>
  );
}
