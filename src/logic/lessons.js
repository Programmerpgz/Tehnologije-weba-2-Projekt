// Dodaje vožnjama ime instruktora i "termin" (datum + vrijeme) po kojem se može sortirati.
import { indexById } from './collections.js'
import { fullName } from './names.js'

export const enrichLessons = (lessons, instructors) => {
  const instructorsById = indexById(instructors)

  return lessons.map((lesson) => {
    const instructor = instructorsById[lesson.instructorId]
    return {
      ...lesson,
      startsAt: `${lesson.date} ${lesson.startTime}`,
      instructorName: instructor ? fullName(instructor) : '',
    }
  })
}
