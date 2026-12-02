/** True for values still waiting on organisers, written as "{Like this}". */
export const isPlaceholder = (value: string) => /^\{.+\}$/.test(value.trim())
