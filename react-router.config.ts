import type { Config } from '@react-router/dev/config'

export default {
  appDirectory: 'src',
  // Static site on S3 + CloudFront: no server rendering at request time.
  ssr: false,
} satisfies Config
