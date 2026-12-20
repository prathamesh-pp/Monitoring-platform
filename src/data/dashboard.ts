export type Widget = {
  id: string
  name: string
  text: string
  kind: 'accounts' | 'risk' | 'alerts' | 'registry' | 'plain'
  values?: number[]
  labels?: string[]
  tone?: 'blue' | 'green' | 'orange'
}

export type Category = { id: string; name: string; widgets: Widget[] }

export const dashboardData: Category[] = [
  {
    id: 'cspm', name: 'CSPM Executive Dashboard', widgets: [
      { id: 'cloud-accounts', name: 'Cloud Accounts', text: 'Connected and disconnected cloud accounts across your organization.', kind: 'accounts', values: [2, 2], labels: ['Connected', 'Not connected'], tone: 'blue' },
      { id: 'risk-assessment', name: 'Cloud Account Risk Assessment', text: 'Current findings across connected cloud accounts.', kind: 'risk', values: [75, 18, 7], labels: ['Passed', 'Failed', 'Warning'], tone: 'green' },
    ],
  },
  {
    id: 'cwpp', name: 'CWPP Dashboard', widgets: [
      { id: 'namespace-alerts', name: 'Top 5 Namespace Specific Alerts', text: 'No graph data available yet. Add a widget to keep your workload alerts together.', kind: 'alerts' },
      { id: 'workload-alerts', name: 'Workload Alerts', text: 'No graph data available yet. Add a widget to keep your workload alerts together.', kind: 'alerts' },
    ],
  },
  {
    id: 'registry', name: 'Registry Scan', widgets: [
      { id: 'image-risk', name: 'Image Risk Assessment', text: '1,470 total vulnerabilities across scanned container images.', kind: 'registry', tone: 'orange' },
      { id: 'image-security', name: 'Image Security Issues', text: '2 images need attention based on their latest registry scan.', kind: 'registry' },
    ],
  },
]
