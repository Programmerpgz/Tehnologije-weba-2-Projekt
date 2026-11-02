// Omotač za asinkrone radnje: pogrešku pretvara u običan objekt koji Redux smije čuvati.
// Instanca klase Error nije "serializable", pa je ne šaljemo u store izravno.
export const safePayload = (call) => async (arg, { rejectWithValue }) => {
  try {
    return await call(arg)
  } catch (error) {
    return rejectWithValue({
      kind: error.kind ?? 'unknown',
      status: error.status ?? null,
      message: error.message,
      fields: error.fields ?? {},
    })
  }
}
