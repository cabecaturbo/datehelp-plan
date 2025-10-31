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

            VStack(alignment: .leading) {
                Text("Tone")
                HStack {
                    VStack { Text("Playful")
                        Slider(value: Binding(get: { vm.tone.playful }, set: { vm.tone.playful = $0 }), in: 0...1)
                    }
                    VStack { Text("Direct")
                        Slider(value: Binding(get: { vm.tone.direct }, set: { vm.tone.direct = $0 }), in: 0...1)
                    }
                    VStack { Text("Polite")
                        Slider(value: Binding(get: { vm.tone.polite }, set: { vm.tone.polite = $0 }), in: 0...1)
                    }
                }
            }

            Button(action: { Task { await vm.analyze() } }) {
                vm.isLoading ? AnyView(ProgressView()) : AnyView(Text("Get guidance"))
            }
            .sheet(isPresented: $vm.showPaywall) {
                PaywallView()
            }

            if let err = vm.error { Text(err).foregroundColor(.red) }

            if !vm.suggestions.isEmpty {
                Text("Suggestions").font(.headline)
                ForEach(vm.suggestions) { s in
                    VStack(alignment: .leading, spacing: 8) {
                        HStack {
                            Text(s.reply).font(.body)
                            Spacer()
                            Text(s.category.rawValue.capitalized)
                                .font(.caption2)
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(Color.blue.opacity(0.15))
                                .foregroundColor(.blue)
                                .cornerRadius(10)
                        }
                        Text(s.rationale).font(.caption).foregroundColor(.secondary)
                    }
                    .padding(8)
                    .background(Color(.secondarySystemBackground))
                    .cornerRadius(8)
                }
                Button("Ask for date variants") {
                    Task { await vm.askForDate(context: "Coffee chat", windows: ["Thu 7pm", "Sat 3pm"]) }
                }
                if !vm.askVariants.isEmpty {
                    Text("Ask variants").font(.headline)
                    ForEach(vm.askVariants, id: \.self) { v in
                        Text(v).padding(6).background(Color(.tertiarySystemFill)).cornerRadius(6)
                    }
                }
            }
            Spacer()
        }
        .padding()
    }
}


