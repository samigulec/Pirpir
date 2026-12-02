// GitHub Actions canlı fiyat doğrulama iş akışını (workflow_dispatch) isteğe bağlı tetikler.
// GITHUB_WORKFLOW_TOKEN tanımlı değilse sessizce atlar (mevcut cron işlerini bozmaz).

export interface DispatchResult {
  ok: boolean;
  status?: number;
  skipped?: string;
  error?: string;
}

export async function triggerGithubPriceSync(maxRoutes?: number): Promise<DispatchResult> {
  const token = process.env.GITHUB_WORKFLOW_TOKEN?.trim();
  if (!token) return { ok: false, skipped: "no_token" };

  const repo = process.env.GITHUB_WORKFLOW_REPO?.trim() || "samigulec/vluchtdeal";
  const workflow = process.env.GITHUB_WORKFLOW_FILE?.trim() || "sync-live-prices.yml";
  const ref = process.env.GITHUB_WORKFLOW_REF?.trim() || "claude/relaxed-hamilton-imw25d";

  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/actions/workflows/${workflow}/dispatches`,
      {
        method: "POST",
        headers: {
          authorization: `Bearer ${token}`,
          accept: "application/vnd.github+json",
          "x-github-api-version": "2022-11-28",
          "content-type": "application/json",
          "user-agent": "vluchtdeal-cron",
        },
        body: JSON.stringify({
          ref,
          ...(maxRoutes ? { inputs: { max_routes: String(maxRoutes) } } : {}),
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (res.status === 204 || res.ok) return { ok: true, status: res.status };
    const text = await res.text().catch(() => "");
    return { ok: false, status: res.status, error: text.slice(0, 200) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
