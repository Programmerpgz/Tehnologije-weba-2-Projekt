// Statusi vožnje i dopušteni prijelazi (scheduled -> completed ili cancelled).

export const LESSON_STATUSES = [
  { value: 'scheduled', label: 'Zakazana' },
  { value: 'completed', label: 'Odrađena' },
  { value: 'cancelled', label: 'Otkazana' },
]

export const lessonStatusLabel = (status) =>
  LESSON_STATUSES.find((item) => item.value === status)?.label ?? status

export const getAllowedTransitions = (status) =>
  status === 'scheduled' ? ['completed', 'cancelled'] : []
