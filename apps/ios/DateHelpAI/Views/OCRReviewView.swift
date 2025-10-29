import SwiftUI

struct OCRReviewView: View {
    @State var rawText: String
    @State private var messages: [ConversationMessage] = []
    @State private var navigate = false

    var body: some View {
        VStack(spacing: 12) {
            if messages.isEmpty {
                Button("Split into lines") { splitIntoMessages() }
            } else {
                List {
                    ForEach(Array(messages.enumerated()), id: \.element.id) { idx, msg in
                        HStack {
                            Picker("", selection: bindingForSpeaker(index: idx)) {
                                Text("You").tag(Speaker.you)
                                Text("Them").tag(Speaker.them)
                            }
                            .pickerStyle(.segmented)
                            TextField("Text", text: bindingForText(index: idx))
                        }
                    }
                }
                Button("Proceed to guidance") { navigate = true }
                    .buttonStyle(.borderedProminent)
            }
        }
        .padding()
        .navigationDestination(isPresented: $navigate) {
            GuidanceView()
                .onAppear {
                    // seed GuidanceView with parsed messages via shared view model
                    // For MVP we use NotificationCenter; later pass via environment.
                    NotificationCenter.default.post(name: NSNotification.Name("seedMessages"), object: messages)
                }
        }
        .navigationTitle("Review Text")
    }

    private func splitIntoMessages() {
        let lines = rawText.split(separator: "\n").map(String.init).filter { !$0.trimmingCharacters(in: .whitespaces).isEmpty }
        messages = lines.map { ConversationMessage(speaker: .them, text: $0) }
    }

    private func bindingForSpeaker(index: Int) -> Binding<Speaker> {
        Binding(get: { messages[index].speaker }, set: { messages[index] = ConversationMessage(id: messages[index].id, speaker: $0, text: messages[index].text) })
    }
    private func bindingForText(index: Int) -> Binding<String> {
        Binding(get: { messages[index].text }, set: { messages[index] = ConversationMessage(id: messages[index].id, speaker: messages[index].speaker, text: $0) })
    }
}


