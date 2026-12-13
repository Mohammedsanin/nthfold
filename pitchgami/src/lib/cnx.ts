export const cnx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ')
