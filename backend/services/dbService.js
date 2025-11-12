import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

// Create PostgreSQL connection pool
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test connection on startup
pool.on('connect', () => {
  console.log('✅ Database connected');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err);
});

/**
 * Execute a SQL query and return results
 */
export async function executeQuery(sql) {
  if (!sql || !sql.trim()) {
    throw new Error('SQL query is empty');
  }

  // Check if database credentials are configured
  if (!process.env.DB_NAME || !process.env.DB_USER) {
    throw new Error('Database not configured. Please set DB_NAME, DB_USER, and DB_PASSWORD in your .env file.');
  }

  let client;
  try {
    client = await pool.connect();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    throw new Error(`Database connection failed: ${error.message}. Please check your database credentials and ensure PostgreSQL is running.`);
  }
  
  try {
    // Remove trailing semicolon if present for cleaner queries
    const cleanSQL = sql.trim().replace(/;?\s*$/, '');
    
    const result = await client.query(cleanSQL);
    
    // Return rows as array of objects
    return result.rows;
  } catch (error) {
    console.error('Database query error:', error);
    throw new Error(`Database error: ${error.message}`);
  } finally {
    if (client) {
      client.release();
    }
  }
}

/**
 * Get database schema information for AI context
 * This helps the AI generate more accurate SQL queries
 */
export async function getSchemaInfo() {
  // Check if database credentials are configured
  if (!process.env.DB_NAME || !process.env.DB_USER) {
    return null;
  }

  try {
    // Query PostgreSQL system tables to get schema information
    const schemaQuery = `
      SELECT 
        t.table_name,
        json_agg(
          json_build_object(
            'name', c.column_name,
            'type', c.data_type,
            'nullable', c.is_nullable = 'YES'
          ) ORDER BY c.ordinal_position
        ) as columns
      FROM information_schema.tables t
      JOIN information_schema.columns c ON t.table_name = c.table_name
      WHERE t.table_schema = 'public'
        AND t.table_type = 'BASE TABLE'
      GROUP BY t.table_name
      ORDER BY t.table_name;
    `;

    const result = await executeQuery(schemaQuery);
    
    if (result.length === 0) {
      return null;
    }

    // Format schema as a readable string for AI
    const schemaText = result.map(table => {
      const columns = table.columns.map(col => 
        `${col.name} (${col.type}${col.nullable ? ', nullable' : ''})`
      ).join(', ');
      return `Table: ${table.table_name}\n  Columns: ${columns}`;
    }).join('\n\n');

    return schemaText;
  } catch (error) {
    // Return null if schema fetch fails - AI will work without it
    return null;
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  await pool.end();
  console.log('Database pool closed');
  process.exit(0);
});

