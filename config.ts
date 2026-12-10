type Config = {
  // endpoints
  beehive: string
  beehiveFilterValues: string
  beekeeper: string
  ecr: string
  es: string
  jenkins: string
  auth: string
  imageSearch: string
  deviceRegistration: string
  experimentalData: string

  // links
  home: string
  portal: string
  dockerRegistry: string
  influxDashboard: string
  adminURL: string
  wifireData: string
  dataDownload: string
  docs: string
  contactUs: string
  officeHours: string
  labs: string

  disableMaps?: boolean
  notice?: Notice    // optional notice banner displayed site-wide
  noticeURL?: string // optional banner config pulled from github
  scheduledMaintenance?: ScheduledMaintenance // weekly maintenance banner config
}

type Notice = {
  message: string,
  severity: 'info' | 'warning' | 'error' | 'success'
}

type ScheduledMaintenance = {
  schedule: { type: 'weekly', day: string }
  startTime: string  // 'HH:MM' in CST
  endTime: string    // 'HH:MM' in CST
  message: string
  severity: 'info' | 'warning' | 'error' | 'success'
}


const prod: Config = {
  // endpoints; no trailing slashes in API endpoints
  // Canary until filter-values and coverage clamping are promoted on /api/v1.
  beehive: 'https://data.sagecontinuum.org/api/v2-canary',
  beehiveFilterValues: 'https://data.sagecontinuum.org/api/v2-canary',
  beekeeper: 'https://api.sagecontinuum.org',
  ecr: 'https://ecr.sagecontinuum.org/api',
  es: 'https://es.sagecontinuum.org/api/v1',
  jenkins: 'https://ecr.sagecontinuum.org/jenkins',
  auth: 'https://auth.sagecontinuum.org',
  imageSearch: 'https://sage-hybrid-search.nrp-nautilus.io',
  deviceRegistration:'https://registration.sagecontinuum.org',
  experimentalData:'https://portal.sagecontinuum.org/experimental-data',

  // links
  home: 'https://sagecontinuum.org',           // used for "home" of other apps
  portal: 'https://portal.sagecontinuum.org',  // used for PortalLink component
  dockerRegistry: 'registry.sagecontinuum.org',
  influxDashboard: 'https://influxdb.sagecontinuum.org/orgs/6aa7e344b342bea3/dashboards',
  adminURL: 'https://admin.sagecontinuum.org',
  wifireData: 'https://wifire-data.sdsc.edu/api',
  dataDownload: 'https://sage-commons.sdsc.edu/sageinterface/dump',
  docs: 'https://sagecontinuum.org/docs',
  contactUs: 'https://sagecontinuum.org/docs/contact-us',
  officeHours: 'https://sagecontinuum.org/docs/events/office-hours',
  labs: 'https://sagecontinuum.org/labs'
}


const dev: Config = {
  ...prod,
  auth: 'http://0.0.0.0:8000',
  // es: 'https://es-dev.sagecontinuum.org/api/v1',
  // ecr: 'https://sage-ecr-dev.sagecontinuum.org/api',
  // jenkins: 'https://jenkins-dev.sagecontinuum.org'
}



const config: Config = {
  ...(process.env.SAGE_UI_SERVICE_CONFIG == 'dev' ? dev : prod),
  disableMaps: false,
  noticeURL: 'https://raw.githubusercontent.com/waggle-sensor/portal-notice/main/notice.json',
  scheduledMaintenance: {
    schedule: {type:  'weekly', day: 'sunday'},
    startTime: '19:00', // 7:00 PM CST
    endTime: '22:15',   // 10:15 PM CST
    message:
      'Scheduled weekly maintenance is currently underway (Sundays, 7:00 PM–10:15 PM CST). ' +
      'During this window, node measurements, system status information, and the ' +
      'Data API may be temporarily unavailable.',
    severity: 'warning'
  },
  /*
  notice: {
    message:
      'Node measurements, system status, and the Data API may be intermittently ' +
      'unavailable throughout Wednesday and Thursday, August 20th and 21st.',
    severity: 'warning'
  },
  */
}


export default config
export type { Notice }
