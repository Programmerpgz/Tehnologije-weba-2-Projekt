// Dodaje kandidatima nazive kategorije i instruktora (koji su na poslužitelju samo id-evi),
// kako bi se po njima moglo pretraživati i sortirati. Originalni zapisi se ne mijenjaju.
import { indexById } from './collections.js'
import { categoryLabel, fullName } from './names.js'

export const enrichCandidates = (candidates, categories, instructors) => {
  const categoriesById = indexById(categories)
  const instructorsById = indexById(instructors)

  return candidates.map((candidate) => {
    const category = categoriesById[candidate.categoryId]
    const instructor = instructorsById[candidate.instructorId]
    return {
      ...candidate,
      categoryCode: category ? category.code : '',
      categoryLabel: category ? categoryLabel(category) : '',
      instructorName: instructor ? fullName(instructor) : '',
    }
  })
}
