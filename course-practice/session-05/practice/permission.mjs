// This worksheet helper is never imported by the MCP runtime.
// Permit only the read-only lookup_rule operation; deny everything else.
export function isPermittedTool(name) {
  return name === 'lookup_rule';
}
