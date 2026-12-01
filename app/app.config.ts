export default defineAppConfig({
  ui: {
    colors: {
      primary: 'white',
      neutral: 'zinc'
    },
    navigationMenu: {
      variants: {
        active: {
          false: {
            linkLeadingIcon: '!text-[var(--ui-text-dimmed)]'
          }
        }
      }
    }
  }
})
