import Foundation

enum RedactionService {
    static func redactPII(_ text: String) -> String {
        // very lightweight redaction: emails/phones/handles
        let patterns = [
            #"[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}"#,
            #"\+?\d[\d\s\-]{6,}\d"#,
            #"@[A-Za-z0-9_]+"#
        ]
        var result = text
        for p in patterns {
            if let regex = try? NSRegularExpression(pattern: p, options: [.caseInsensitive]) {
                result = regex.stringByReplacingMatches(in: result, options: [], range: NSRange(location: 0, length: result.utf16.count), withTemplate: "[REDACTED]")
            }
        }
        return result
    }
}


