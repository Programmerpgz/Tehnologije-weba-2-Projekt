
// Pomoćne funkcije za stanje zahtjeva: 'idle', 'loading', 'succeeded', 'failed'.

// Ako se podaci ponovno dohvaćaju, a već ih imamo, nastavljamo prikazivati stare
// umjesto da zaslon zamijenimo kružićem učitavanja.
export const getVisibleStatus = (status, hasData) =>
  status === 'loading' && hasData ? 'succeeded' : status

// Više zahtjeva spaja u jedno stanje: pogreška je važnija od učitavanja, a učitavanje od mirovanja.
const STATUS_PRIORITY = ['failed', 'loading', 'idle', 'succeeded']

export const combineStatuses = (...statuses) =>
  STATUS_PRIORITY.find((status) => statuses.includes(status)) ?? 'idle'
