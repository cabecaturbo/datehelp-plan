import SwiftUI

struct OnboardingView: View {
    @State private var showGuidance = false
    var body: some View {
        VStack(spacing: 20) {
            Text("DateHelp AI")
                .font(.largeTitle).bold()
            Text("Import screenshots of your dating conversations and get smart, respectful guidance that moves the chat toward an in‑person date.")
                .multilineTextAlignment(.center)
            Button("Try Now") { showGuidance = true }
                .buttonStyle(.borderedProminent)
        }
        .padding()
        .sheet(isPresented: $showGuidance) {
            GuidanceView()
        }
    }
}


