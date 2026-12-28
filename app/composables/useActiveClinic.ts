import { clinicConfig as defaultConfig, type ClinicConfig } from '~/config/clinic'

export const useActiveClinic = () => {
  const clinic = useState<ClinicConfig>('active_clinic_config', () => defaultConfig)
  const logoVariant = useState<'default' | 'angel' | 'dental-smile'>('active_logo_variant', () => 'dental-smile')

  const setActiveClinic = (
    config: ClinicConfig,
    variant: 'default' | 'angel' | 'dental-smile' = 'default',
  ) => {
    clinic.value = config
    logoVariant.value = variant
  }

  return {
    clinic,
    logoVariant,
    setActiveClinic,
  }
}
