import Foundation
import UIKit
import Vision

enum VisionOCRService {
    static func extractText(from images: [UIImage]) async -> String {
        await withCheckedContinuation { cont in
            let queue = DispatchQueue(label: "ocr.queue")
            queue.async {
                var allText: [String] = []
                let recognize = VNRecognizeTextRequest()
                recognize.recognitionLevel = .accurate
                recognize.usesLanguageCorrection = true
                for img in images {
                    guard let cg = img.cgImage else { continue }
                    let reqHandler = VNImageRequestHandler(cgImage: cg, options: [:])
                    do {
                        try reqHandler.perform([recognize])
                        let texts = recognize.results?.compactMap { $0.topCandidates(1).first?.string } ?? []
                        allText.append(texts.joined(separator: "\n"))
                    } catch { continue }
                }
                cont.resume(returning: allText.joined(separator: "\n\n"))
            }
        }
    }
}


