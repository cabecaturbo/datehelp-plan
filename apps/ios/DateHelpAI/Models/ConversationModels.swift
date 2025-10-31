import Foundation

enum Speaker: String, Codable { case you, them }

struct ConversationMessage: Identifiable, Codable {
    let id: UUID
    let speaker: Speaker
    let text: String
    init(id: UUID = UUID(), speaker: Speaker, text: String) {
        self.id = id
        self.speaker = speaker
        self.text = text
    }
}

struct ToneConfig: Codable {
    var playful: Double = 0.5
    var direct: Double = 0.5
    var polite: Double = 0.5
}

enum SuggestionCategory: String, Codable { case question, statement, pass }

struct Suggestion: Identifiable, Codable {
    let id: UUID
    let reply: String
    let rationale: String
    let nextTurns: [String]
    let category: SuggestionCategory
    init(id: UUID = UUID(), reply: String, rationale: String, nextTurns: [String], category: SuggestionCategory) {
        self.id = id
        self.reply = reply
        self.rationale = rationale
        self.nextTurns = nextTurns
        self.category = category
    }
}

struct GuidanceResponse: Codable {
    let suggestions: [Suggestion]
}


