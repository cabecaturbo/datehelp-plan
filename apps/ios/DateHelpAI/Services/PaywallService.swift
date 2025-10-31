import Foundation

final class PaywallService {
    static let shared = PaywallService()
    private let usedKey = "dh_free_analyses_used"
    private let subKey = "dh_is_subscribed"

    private init() {}

    var isSubscribed: Bool {
        get { UserDefaults.standard.bool(forKey: subKey) }
        set { UserDefaults.standard.set(newValue, forKey: subKey) }
    }

    var freeAnalysesUsed: Int {
        UserDefaults.standard.integer(forKey: usedKey)
    }

    func canAnalyze() -> Bool {
        if isSubscribed { return true }
        return freeAnalysesUsed < 1
    }

    func incrementUsageIfNeeded() {
        guard !isSubscribed else { return }
        let used = freeAnalysesUsed
        if used < 1 {
            UserDefaults.standard.set(used + 1, forKey: usedKey)
        }
    }

    // Stubs for MVP; replace with StoreKit 2 purchase/restore
    func subscribeStub() {
        isSubscribed = true
    }

    func restoreStub() {
        // In a real implementation, query StoreKit 2 entitlements.
        // Here we do nothing.
    }
}


