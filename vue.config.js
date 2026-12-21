// Dev server meneruskan /api ke worker-smart-parking (worker hanya mengizinkan CORS *.pptik.id).
module.exports = {
  devServer: {
    proxy: {
      '/api': {
        target: process.env.WORKER_URL || 'http://localhost:5019',
        pathRewrite: { '^/api': '' }
      }
    }
  }
}
