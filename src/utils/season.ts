export type Season = "christmas"

/**
 * Interruptor de temporada.
 * Cambia `active` a `null` para quitar toda la decoración de temporada.
 * El sitio es estático (output: 'export'): el cambio aplica en el siguiente build.
 */
export const SEASON: { active: Season | null } = {
    active: "christmas",
}

export const isSeason = (season: Season) => SEASON.active === season
