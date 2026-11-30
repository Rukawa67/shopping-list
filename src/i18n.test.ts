import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// The language is detected when the module loads, so each test imports it fresh.
async function loadWithLanguages(...languages: string[]) {
  vi.stubGlobal('navigator', { languages })
  return import('./i18n.ts')
}

beforeEach(() => {
  vi.resetModules()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('language detection', () => {
  it.each([
    { languages: ['en-GB'], language: 'en', locale: 'en-GB' },
    { languages: ['es-MX'], language: 'es', locale: 'es-MX' },
    { languages: ['pt-PT'], language: 'pt', locale: 'pt-PT' },
    { languages: ['PT-br'], language: 'pt', locale: 'PT-br' },
    { languages: ['fr-FR', 'pt-BR', 'es'], language: 'pt', locale: 'pt-BR' },
    { languages: ['fr-FR', 'de'], language: 'en', locale: 'en-US' },
    { languages: [], language: 'en', locale: 'en-US' },
  ])(
    'picks $language for $languages',
    async ({ languages, language, locale }) => {
      const i18n = await loadWithLanguages(...languages)

      expect(i18n.language).toBe(language)
      expect(i18n.locale).toBe(locale)
    },
  )
})

describe('dates', () => {
  // Patterns are loose about punctuation, which varies between ICU versions.
  it.each([
    { locale: 'en-US', date: /^Nov 30, 2026$/, label: /^Created on Nov/ },
    { locale: 'es-MX', date: /^30 nov\.? 2026$/, label: /^Creada el 30/ },
    { locale: 'pt-BR', date: /^30 de nov\.? de 2026$/, label: /^Criada em 30/ },
  ])('are formatted for $locale', async ({ locale, date, label }) => {
    const { formatDate, t } = await loadWithLanguages(locale)
    const formatted = formatDate(new Date(2026, 10, 30, 12).getTime())

    expect(formatted).toMatch(date)
    expect(t.createdOn(formatted)).toMatch(label)
  })
})

describe('plural forms', () => {
  it.each([
    {
      language: 'en',
      counts: ['1 of 1 found', '1 of 2 found'],
      pending: ['1 item has', '2 items have'],
    },
    {
      language: 'es',
      counts: ['1 de 1 encontrado', '1 de 2 encontrados'],
      pending: ['Falta 1 producto', 'Faltan 2 productos'],
    },
    {
      language: 'pt',
      counts: ['1 de 1 encontrado', '1 de 2 encontrados'],
      pending: ['encontrar 1 item.', 'encontrar 2 itens.'],
    },
  ])('counts correctly in $language', async ({ language, counts, pending }) => {
    const { t } = await loadWithLanguages(language)

    expect([t.foundCount(1, 1), t.foundCount(1, 2)]).toEqual(counts)
    expect(t.purchaseMessage(1)).toContain(pending[0])
    expect(t.purchaseMessage(2)).toContain(pending[1])
  })
})
