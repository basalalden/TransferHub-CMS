import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    // TODO: Replace with your Sanity project ID and dataset
    projectId: 'gmly9rwv',
    dataset: 'production',
  },
})
