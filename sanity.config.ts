import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'transferhub-cms',
  title: 'TransferHub CMS',

  // TODO: Replace with your Sanity project ID and dataset
  // Get these from https://www.sanity.io/manage after creating a project
  projectId: 'gmly9rwv',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
