// Local fallback heuristics for testing
export function fallbackUrlAnalysis(url) {
  let score = 0;
  if (!/^https:/.test(url)) score += 30;
  if (/login|bank|verify/i.test(url)) score += 25;
  return { riskScore: Math.min(score, 100), source: "fallback" };
}

export function fallbackIpRep(ip) {
  return { abuseScore: ip.startsWith("192.168") ? 0 : 20, reputation: "demo" };
}
