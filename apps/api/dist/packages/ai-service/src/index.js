class StubAiService {
    async generatePlan(input) {
        const title = input.titleHint || "Coffee + Walk";
        return {
            title,
            summary: input.summaryContext || "Casual coffee followed by a scenic walk.",
            steps: ["Meet at a cafe", "Grab coffee", "Walk nearby"],
            tags: ["budget", "outdoor"],
        };
    }
}
let instance = null;
export function getAiService() {
    if (instance)
        return instance;
    // For MVP, always use stub unless explicitly replaced later
    instance = new StubAiService();
    return instance;
}
