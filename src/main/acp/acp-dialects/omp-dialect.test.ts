import { expect, it } from 'vitest'
import { AcpAgentError } from '../transport/acp-errors'
import { OMP_ACP_DIALECT } from './omp-dialect'

it('keeps the saved session when OMP cannot restore its model', () => {
  // session/load fails closed while the saved model's provider is signed out;
  // replacing the session here loses it for good once the user signs back in.
  const signedOut = new AcpAgentError(-32603, 'Internal error', {
    details: 'Could not restore model anthropic/claude-opus-5-5'
  })
  expect(OMP_ACP_DIALECT.reopenRefusedKeepSession?.(signedOut)).toBe(true)

  const other = new AcpAgentError(-32603, 'Internal error', {
    details: 'session file is corrupt'
  })
  expect(OMP_ACP_DIALECT.reopenRefusedKeepSession?.(other)).toBe(false)
})
