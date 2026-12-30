// The only place to configure PostHog. See "Analytics" in README.md.
// The project token (phc_…) is public: it can only send events.
// Never put a personal API key (phx_…) or any other secret here.
export default {
	token: "phc_CoxT2PxFqkPAvZFgdLgCPcPAv2RyNnS77WzfSQFsmHAV",
	apiHost: "https://eu.i.posthog.com",
	uiHost: "https://eu.posthog.com",
	// Analytics runs on this hostname only.
	hostname: "matthewallen.me",
	// localStorage key that holds a visitor's opt-out, and nothing else.
	preferenceKey: "analytics-preference",
};
