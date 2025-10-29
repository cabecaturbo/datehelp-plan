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

struct Suggestion: Identifiable, Codable {
    let id: UUID
    let reply: String
    let rationale: String
    let nextTurns: [String]
    init(id: UUID = UUID(), reply: String, rationale: String, nextTurns: [String]) {
        self.id = id
        self.reply = reply
        self.rationale = rationale
        self.nextTurns = nextTurns
    }
}

struct GuidanceResponse: Codable {
    let suggestions: [Suggestion]
}


