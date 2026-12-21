import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'cucumber-reports',
    compatibilityDate: '2026-04-21',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: 'worker/index.ts',
    observability: {
      logs: {
        enabled: true,
        invocationLogs: false,
        headSamplingRate: 1,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.05,
      },
    },
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*'],
    },
    env: {
      REPORTS_BUCKET: bindings.r2({
        name: 'cucumber-reports-anonymous-envelopes',
      }),
      ASSETS: bindings.assets(),
      BASE_URL: bindings.secret(),
      SIGNING_KEY: bindings.secret(),
      UPLOAD_TTL: bindings.secret(),
    },
  },
})
