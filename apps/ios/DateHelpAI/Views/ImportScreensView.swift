import SwiftUI
import PhotosUI

struct ImportScreensView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var selection: [PhotosPickerItem] = []
    @State private var uiImages: [UIImage] = []
    @State private var extracted = ""
    @State private var isProcessing = false
    @State private var goToReview = false

    var body: some View {
        NavigationStack {
            VStack(spacing: 16) {
                PhotosPicker(selection: $selection, maxSelectionCount: 5, matching: .images) {
                    Text("Select screenshots")
                }
                .onChange(of: selection) { _ in Task { await loadImages() } }

                if isProcessing { ProgressView("Extracting text…") }
                if !extracted.isEmpty {
                    Text("Preview (editable)")
                        .font(.headline)
                    TextEditor(text: $extracted)
                        .frame(height: 220)
                        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color.secondary))
                }
                Button("Continue") { goToReview = true }
                    .disabled(extracted.isEmpty)
                Spacer()
            }
            .padding()
            .navigationDestination(isPresented: $goToReview) {
                OCRReviewView(rawText: extracted)
            }
            .navigationTitle("Import Screenshots")
        }
    }

    private func loadImages() async {
        isProcessing = true
        uiImages.removeAll()
        for item in selection {
            if let data = try? await item.loadTransferable(type: Data.self), let img = UIImage(data: data) {
                uiImages.append(img)
            }
        }
        extracted = await VisionOCRService.extractText(from: uiImages)
        isProcessing = false
    }
}


