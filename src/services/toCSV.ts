export const toCSV = (data: Record<string, any>[]) => {
  if (!Array.isArray(data) || data.length === 0) {
    return ''
  }

  const headers = Object.keys(data[0])
  const csv = [
    headers.join(','),
    ...data.map((row) => headers.map((fieldName) => JSON.stringify(row[fieldName])).join(',')),
  ].join('\r\n')
  return csv
}

export const downloadAsCSV = (data: Record<string, any>[], filename: string): boolean => {
  const csv = toCSV(data)

  if (!csv) {
    return false
  }

  const blob = new Blob([csv], { type: 'text/csv' })

  const link = document.createElement('a')
  const url = window.URL.createObjectURL(blob)
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)

  return true
}
