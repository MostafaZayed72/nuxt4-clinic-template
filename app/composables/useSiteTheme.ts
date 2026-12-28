export type SiteTheme = 'light' | 'dark'

export const useSiteTheme = () => {
  const theme = useCookie<SiteTheme>('clinic_theme', {
    default: () => 'light',
    watch: true,
  })

  const isDark = computed(() => theme.value === 'dark')

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  useHead(() => ({
    htmlAttrs: {
      class: theme.value === 'dark' ? 'dark' : '',
    },
  }))

  return {
    theme,
    isDark,
    toggleTheme,
  }
}
