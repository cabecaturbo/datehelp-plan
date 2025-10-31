import SwiftUI

struct PaywallView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var isProcessing = false

    var body: some View {
        VStack(spacing: 16) {
            Text("Get More Dates with Pro")
                .font(.title2)
                .multilineTextAlignment(.center)
            Text("You've used your free analysis. Unlock unlimited conversation analyses for $9.99/month.")
                .font(.body)
                .multilineTextAlignment(.center)
                .foregroundColor(.secondary)

            Button(action: subscribe) {
                isProcessing ? AnyView(ProgressView()) : AnyView(Text("Subscribe $9.99/mo").bold())
            }
            .buttonStyle(.borderedProminent)

            Button("Restore Purchases", action: restore)
                .buttonStyle(.bordered)

            Button("Not now") { dismiss() }
                .foregroundColor(.secondary)
        }
        .padding()
    }

    private func subscribe() {
        guard !isProcessing else { return }
        isProcessing = true
        // Stub: Replace with StoreKit 2
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
            PaywallService.shared.subscribeStub()
            isProcessing = false
            dismiss()
        }
    }

    private func restore() {
        PaywallService.shared.restoreStub()
        // In a real flow, reflect entitlement state after restore.
        dismiss()
    }
}


