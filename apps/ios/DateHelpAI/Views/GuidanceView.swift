import SwiftUI

struct GuidanceView: View {
    @StateObject var vm = GuidanceViewModel()
    @State private var inputText = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("Conversation")
                .font(.headline)
            List {
                ForEach(vm.messages) { msg in
                    HStack {
                        Text(msg.speaker == .you ? "You:" : "Them:")
                            .fontWeight(.semibold)
                        Text(msg.text)
                    }
                }
            }.frame(height: 220)

            HStack {
                TextField("Type your latest message…", text: $inputText)
                    .textFieldStyle(RoundedBorderTextFieldStyle())
                Button("Add") {
                    guard !inputText.isEmpty else { return }
                    vm.messages.append(ConversationMessage(speaker: .you, text: inputText))
                    inputText = ""
                }
            }

            Button(action: { Task { await vm.analyze() } }) {
                vm.isLoading ? AnyView(ProgressView()) : AnyView(Text("Get guidance"))
            }

            if let err = vm.error { Text(err).foregroundColor(.red) }

            if !vm.suggestions.isEmpty {
                Text("Suggestions").font(.headline)
                ForEach(vm.suggestions) { s in
                    VStack(alignment: .leading, spacing: 8) {
                        Text(s.reply).font(.body)
                        Text(s.rationale).font(.caption).foregroundColor(.secondary)
                    }
                    .padding(8)
                    .background(Color(.secondarySystemBackground))
                    .cornerRadius(8)
                }
            }
            Spacer()
        }
        .padding()
    }
}


