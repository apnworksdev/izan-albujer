import {colorInput} from '@sanity/color-input'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {deployTool} from './deployTool'
import {schemaTypes} from './schemaTypes'
import {SINGLETONS, structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Izan Albujer',

  projectId: '4zsivrab',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool(), colorInput()],
  tools: (tools) => [...tools, deployTool],

  schema: {
    types: schemaTypes,
  },

  document: {
    newDocumentOptions: (prev, {creationContext}) => {
      if (creationContext.type === 'global') {
        return prev.filter(
          (template) =>
            !SINGLETONS.includes(template.templateId) && template.templateId !== 'deployRequest',
        )
      }
      return prev
    },
    actions: (prev, {schemaType}) => {
      if (SINGLETONS.includes(schemaType) || schemaType === 'deployRequest') {
        return prev.filter((action) => action.action !== 'duplicate')
      }
      return prev
    },
  },
})
