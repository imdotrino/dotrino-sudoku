// Formas de datos del Sudoku que se repiten entre el motor, la partida, el mapa y
// el almacén. Solo tipos (JSDoc): este módulo no exporta nada en tiempo de ejecución.

/** Tablero de 81 casillas, 0 = vacía; índice i → fila i/9, columna i%9. @typedef {number[]} Grid */

/**
 * Banda de dificultad: técnica humana [min, max] (1 single … 5 trío, 99 avanzado),
 * tope de huecos y suelo de pistas.
 * @typedef {{ min: number, max: number, capEmpties: number, minClues: number }} Band
 */

/**
 * Lo que pide un nivel concreto al generador.
 * @typedef {object} LevelSpec
 * @property {number} [minLevel]
 * @property {number} [maxLevel]
 * @property {number} [cap]       tope de huecos (niveles de iniciación)
 * @property {number} [minClues]  suelo de pistas (niveles difíciles)
 */

/** Nombre de banda ('easy'..'expert') o spec por nivel. @typedef {string | LevelSpec} DifficultySpec */

/**
 * @typedef {object} GeneratedPuzzle
 * @property {Grid} puzzle
 * @property {Grid} solution
 * @property {number} seed
 * @property {number} clues
 * @property {number} level  técnica más difícil que exige
 */

/**
 * De dónde viene la partida: un nivel del mapa, el reto diario o un enlace.
 * @typedef {{ kind: 'level', nodeId: string, boss: boolean, region: number }
 *   | { kind: 'daily', date: number }
 *   | { kind: 'shared', givens: string }} GameCtx
 */

/** @typedef {{ i: number, value: number, notes: number }} HistoryEntry */

/**
 * Estado de una partida en curso.
 * @typedef {object} GameState
 * @property {string} difficulty
 * @property {number} seed
 * @property {string} source        'normal' | 'daily' | 'shared'
 * @property {number | null} daily  YYYYMMDD si es reto diario
 * @property {boolean} unique       ¿solución única?
 * @property {number[]} given       1 = casilla dada
 * @property {number[]} hinted      1 = revelada por pista
 * @property {Grid} cells
 * @property {Grid} solution
 * @property {number[]} notes       bitmask de notas (bit v = 1<<v)
 * @property {number} selected      -1 = ninguna
 * @property {number} activeDigit
 * @property {number} prevDigit
 * @property {boolean} eraseMode
 * @property {boolean} notesMode
 * @property {number} mistakes
 * @property {number} hintsUsed
 * @property {number} elapsedMs
 * @property {boolean} completed
 * @property {HistoryEntry[]} history
 * @property {string} givensStr
 * @property {GameCtx} [ctx]        lo pone main.js al abrirla
 * @property {boolean} [paused]
 */

/** Partida serializada para reanudar. @typedef {Omit<GameState, 'activeDigit' | 'prevDigit' | 'eraseMode' | 'history' | 'ctx' | 'paused'>} SavedGame */

/** Partida guardada con su contexto. @typedef {SavedGame & { ctx: GameCtx }} SaveRecord */

/** Partidas en curso por clave de contexto, y la última jugada. @typedef {{ map: Record<string, SaveRecord>, last: string | null }} Saves */

/** @typedef {{ done?: boolean, stars?: number, bestMs?: number, shared?: boolean }} NodeProgress */

/** @typedef {{ last: number, streak: number }} DailyProgress */

/**
 * Progreso de la aventura: una entrada por nodo del mapa, más el saldo de pistas y la
 * racha diaria en el mismo registro. Las entradas de nodo se leen con `nodeProgress()`.
 * @typedef {{ hints?: number, daily?: DailyProgress, [nodeId: string]: NodeProgress | DailyProgress | number | undefined }} Progress
 */

/**
 * Nodo del mapa de niveles.
 * @typedef {object} MapNode
 * @property {string} id
 * @property {'normal' | 'boss'} type
 * @property {string} diff
 * @property {number} x            0..1 a lo ancho del mapa
 * @property {number} row
 * @property {number} seed
 * @property {string[]} requires
 * @property {'all' | 'any'} requireMode
 * @property {number} gate         estrellas para entrar
 * @property {number} region
 * @property {number} label
 * @property {LevelSpec} spec
 */

export {};
