// Cookieless PostHog pageview analytics, production domain only.
(function () {
	// Public "Project token" from PostHog > Settings > Project
	const projectToken = "phc_CoxT2PxFqkPAvZFgdLgCPcPAv2RyNnS77WzfSQFsmHAV";
	const productionHosts = ["matthewallen.me", "www.matthewallen.me"];

	if (
		!productionHosts.includes(window.location.hostname) ||
		projectToken.includes("REPLACE_WITH")
	) {
		return;
	}

	// Query strings and fragments can carry personal data.
	function stripUrlDetails(properties) {
		Object.keys(properties || {}).forEach(function (key) {
			const value = properties[key];
			if (typeof value === "string" && /^https?:\/\//i.test(value)) {
				properties[key] = value.split(/[?#]/)[0];
			}
		});
	}

	try {
		// Official loader snippet: https://posthog.com/docs/integrate/snippet
		// prettier-ignore
		!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

		window.posthog.init(projectToken, {
			api_host: "https://eu.i.posthog.com",
			defaults: "2026-08-30",

			// No cookies, localStorage or sessionStorage; no person profiles.
			cookieless_mode: "always",
			person_profiles: "never",

			// One pageview per page load.
			capture_pageview: true,
			capture_pageleave: false,

			autocapture: false,
			rageclick: false,
			capture_dead_clicks: false,
			capture_heatmaps: false,
			capture_performance: false,
			capture_exceptions: false,
			disable_session_recording: true,
			disable_surveys: true,
			disable_product_tours: true,
			disable_conversations: true,
			disable_web_experiments: true,
			advanced_disable_flags: true,
			disable_external_dependency_loading: true,

			mask_personal_data_properties: true,
			before_send: function (event) {
				if (event) {
					stripUrlDetails(event.properties);
					stripUrlDetails(event.$set);
					stripUrlDetails(event.$set_once);
				}
				return event;
			},
		});
	} catch (error) {
		// Analytics must never affect the website.
	}
})();
