type SaasEventMap = {
  demo_form_submit: {
    plan_tier: "free" | "pro" | "enterprise";
    cta_location: string;
  };
  trial_started: {
    plan_tier: "pro" | "enterprise";
    billing_cycle: "monthly" | "annual";
  };
  feature_activated: {
    feature_name: string;
    is_first_use: boolean;
  };
};

export function trackSaasEvent<K extends keyof SaasEventMap>(
  eventName: K,
  params: SaasEventMap[K]
): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}
