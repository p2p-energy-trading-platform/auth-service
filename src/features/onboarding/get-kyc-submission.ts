import type { KycRepository } from './repository.js';

export interface GetKycSubmissionInput {
  userId: string;
}

export class GetKycSubmissionUseCase {
  constructor(private readonly kyc: KycRepository) {}

  async execute(input: GetKycSubmissionInput) {
    return this.kyc.findByUserId(input.userId);
  }
}
