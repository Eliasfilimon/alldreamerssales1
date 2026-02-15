export function formatTZS(amount){
  if(typeof amount !== 'number') return amount
  return `TZS ${amount.toLocaleString('sw-TZ')}`
}

export function formatDateTZ(dateStr){
  try{
    const d = new Date(dateStr)
    return d.toLocaleDateString('sw-TZ', { year: 'numeric', month: 'short', day: 'numeric' })
  }catch{
    return dateStr
  }
}

export function formatCurrency(amount) {
  if (typeof amount !== 'number') return 'TZS 0';
  return 'TZS ' + amount.toLocaleString();
}

export function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}
