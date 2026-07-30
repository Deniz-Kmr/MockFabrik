import { faker } from '@faker-js/faker/locale/tr'

const generators = {
  name: () => faker.person.fullName(),
  email: () => faker.internet.email(),
  number: (field) => faker.number.int({ min: field.min ?? 0, max: field.max ?? 100 }),
  date: () => faker.date.past({ years: 3 }).toISOString().split('T')[0],
  city: () => faker.location.city(),
  phone: () => faker.phone.number(),
  sentence: () => faker.lorem.sentence(),
  boolean: () => faker.datatype.boolean(),
  avatar: () => faker.image.avatar(),
  uuid: () => faker.string.uuid(),
}

export function generateField(field) {
  const gen = generators[field.type]
  if (!gen) return null
  return gen(field)
}

export function generateRecord(fields) {
  const record = {}

  const nameField = fields.find((f) => f.type === 'name')
  let firstName = null
  let lastName = null

  if (nameField) {
    firstName = faker.person.firstName()
    lastName = faker.person.lastName()
    record[nameField.label] = `${firstName} ${lastName}`
  }

  for (const field of fields) {
    if (field.type === 'name') continue

    if (field.type === 'email' && firstName) {
      record[field.label] = faker.internet.email({ firstName, lastName })
    } else {
      record[field.label] = generateField(field)
    }
  }

  return record
}

export function generateRecords(fields, count) {
  return Array.from({ length: count }, () => generateRecord(fields))
}
