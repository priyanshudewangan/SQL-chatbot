/**
 * Validates SQL queries for safety
 * Only allows SELECT queries, blocks DROP, UPDATE, DELETE, INSERT, etc.
 */

const DANGEROUS_KEYWORDS = [
  'DROP',
  'DELETE',
  'UPDATE',
  'INSERT',
  'ALTER',
  'CREATE',
  'TRUNCATE',
  'EXEC',
  'EXECUTE',
  'CALL',
  'GRANT',
  'REVOKE',
  'MERGE',
  'REPLACE'
];

const ALLOWED_KEYWORDS = [
  'SELECT',
  'WITH',
  'FROM',
  'WHERE',
  'JOIN',
  'INNER',
  'LEFT',
  'RIGHT',
  'FULL',
  'OUTER',
  'ON',
  'GROUP',
  'BY',
  'HAVING',
  'ORDER',
  'LIMIT',
  'OFFSET',
  'UNION',
  'INTERSECT',
  'EXCEPT',
  'AS',
  'AND',
  'OR',
  'NOT',
  'IN',
  'EXISTS',
  'LIKE',
  'ILIKE',
  'BETWEEN',
  'IS',
  'NULL',
  'DISTINCT',
  'COUNT',
  'SUM',
  'AVG',
  'MAX',
  'MIN',
  'CASE',
  'WHEN',
  'THEN',
  'ELSE',
  'END'
];

export function validateSQL(sql) {
  if (!sql || typeof sql !== 'string') {
    return {
      isValid: false,
      error: 'SQL query is empty or invalid'
    };
  }

  const upperSQL = sql.trim().toUpperCase();

  // Check if query starts with SELECT or WITH (CTE)
  if (!upperSQL.startsWith('SELECT') && !upperSQL.startsWith('WITH')) {
    return {
      isValid: false,
      error: 'Only SELECT queries are allowed. Query must start with SELECT or WITH.'
    };
  }

  // Check for dangerous keywords
  for (const keyword of DANGEROUS_KEYWORDS) {
    // Use word boundaries to avoid false positives
    const regex = new RegExp(`\\b${keyword}\\b`, 'i');
    if (regex.test(sql)) {
      return {
        isValid: false,
        error: `Query contains forbidden keyword: ${keyword}. Only SELECT queries are allowed.`
      };
    }
  }

  // Additional check: ensure no semicolon-separated multiple statements
  const statements = sql.split(';').filter(s => s.trim().length > 0);
  if (statements.length > 1) {
    return {
      isValid: false,
      error: 'Multiple SQL statements are not allowed. Please provide a single SELECT query.'
    };
  }

  return {
    isValid: true
  };
}

