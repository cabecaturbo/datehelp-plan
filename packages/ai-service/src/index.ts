export interface GeneratePlanInput {
	userId: string;
	titleHint?: string;
	summaryContext?: string;
	interests?: string[];
}

export interface GeneratePlanOutput {
	title: string;
	summary: string;
	steps: string[];
	tags: string[];
}

export interface AiService {
	generatePlan(input: GeneratePlanInput): Promise<GeneratePlanOutput>;
}

class StubAiService implements AiService {
	async generatePlan(input: GeneratePlanInput): Promise<GeneratePlanOutput> {
		const title = input.titleHint || "Coffee + Walk";
		return {
			title,
			summary: input.summaryContext || "Casual coffee followed by a scenic walk.",
			steps: ["Meet at a cafe", "Grab coffee", "Walk nearby"],
			tags: ["budget", "outdoor"],
		};
	}
}

let instance: AiService | null = null;

export function getAiService(): AiService {
	if (instance) return instance;
	// For MVP, always use stub unless explicitly replaced later
	instance = new StubAiService();
	return instance;
}
