import Foundation
import SwiftUI

@MainActor
final class GuidanceViewModel: ObservableObject {
    @Published var messages: [ConversationMessage] = []
    @Published var suggestions: [Suggestion] = []
    @Published var isLoading = false
    @Published var error: String?

    func analyze() async {
        isLoading = true
        defer { isLoading = false }
        do {
            let redacted = messages.map { ConversationMessage(id: $0.id, speaker: $0.speaker, text: RedactionService.redactPII($0.text)) }
            let resp = try await ApiClient.shared.analyze(userId: "demo-user", messages: redacted, tone: nil)
            self.suggestions = resp.suggestions
        } catch {
            self.error = "Failed to analyze conversation"
        }
    }

    init() {
        NotificationCenter.default.addObserver(forName: NSNotification.Name("seedMessages"), object: nil, queue: .main) { note in
            if let msgs = note.object as? [ConversationMessage] {
                self.messages = msgs
            }
        }
    }
}


