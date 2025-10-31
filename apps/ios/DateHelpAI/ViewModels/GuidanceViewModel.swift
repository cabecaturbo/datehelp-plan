import Foundation
import SwiftUI

@MainActor
final class GuidanceViewModel: ObservableObject {
    @Published var messages: [ConversationMessage] = []
    @Published var suggestions: [Suggestion] = []
    @Published var isLoading = false
    @Published var error: String?
    @Published var tone = ToneConfig()
    @Published var askVariants: [String] = []
    @Published var showPaywall: Bool = false

    func analyze() async {
        guard PaywallService.shared.canAnalyze() else {
            showPaywall = true
            return
        }
        isLoading = true
        defer { isLoading = false }
        do {
            let redacted = messages.map { ConversationMessage(id: $0.id, speaker: $0.speaker, text: RedactionService.redactPII($0.text)) }
            let resp = try await ApiClient.shared.analyze(userId: "demo-user", messages: redacted, tone: tone)
            self.suggestions = resp.suggestions
            PaywallService.shared.incrementUsageIfNeeded()
        } catch {
            self.error = "Failed to analyze conversation"
        }
    }

    func askForDate(context: String, windows: [String]) async {
        isLoading = true
        defer { isLoading = false }
        do {
            self.askVariants = try await ApiClient.shared.askForDate(context: context, windows: windows, style: tone.polite >= 0.7 ? "polite" : (tone.direct >= 0.7 ? "direct" : "playful"))
        } catch {
            self.error = "Failed to generate ask-for-date"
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


