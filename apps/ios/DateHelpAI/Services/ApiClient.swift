import Foundation

final class ApiClient {
    static let shared = ApiClient()

    private let baseURL: URL
    private let session: URLSession

    init(baseURL: URL = URL(string: ProcessInfo.processInfo.environment["API_URL"] ?? "http://localhost:3000")!,
         session: URLSession = .shared) {
        self.baseURL = baseURL
        self.session = session
    }

    struct AnalyzeRequest: Codable {
        let userId: String
        let messages: [ConversationMessage]
        let tone: ToneConfig?
    }

    func analyze(userId: String, messages: [ConversationMessage], tone: ToneConfig? = nil) async throws -> GuidanceResponse {
        let req = AnalyzeRequest(userId: userId, messages: messages, tone: tone)
        var urlReq = URLRequest(url: baseURL.appendingPathComponent("/conversation/analyze"))
        urlReq.httpMethod = "POST"
        urlReq.setValue("application/json", forHTTPHeaderField: "Content-Type")
        urlReq.httpBody = try JSONEncoder().encode(req)
        let (data, resp) = try await session.data(for: urlReq)
        guard let http = resp as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw NSError(domain: "ApiClient", code: 1)
        }
        return try JSONDecoder().decode(GuidanceResponse.self, from: data)
    }
}


