import { generateSQL } from '../services/aiService.js';
import { validateSQL } from '../services/sqlValidator.js';
import { executeQuery } from '../services/dbService.js';

export const queryHandler = async (req, res) => {
  // Set timeout for the request (30 seconds)
  const timeout = setTimeout(() => {
    if (!res.headersSent) {
      console.error('⏱️ Request timeout after 30 seconds');
      res.status(504).json({
        error: 'Request timeout',
        message: 'The request took too long to process. Please try again.'
      });
    }
  }, 30000);

  // Ensure response is only sent once
  let responseSent = false;
  
  const sendResponse = (status, data) => {
    clearTimeout(timeout);
    if (!responseSent) {
      responseSent = true;
      res.status(status).json(data);
    }
  };

  try {
    console.log('📥 Received query request:', req.body.prompt?.substring(0, 50));
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return sendResponse(400, {
        error: 'Invalid request',
        message: 'Please provide a valid prompt in the request body'
      });
    }

    // Step 1: Generate SQL using AI
    let aiResponse;
    try {
      aiResponse = await generateSQL(prompt);
    } catch (aiError) {
      console.error('AI generation error:', aiError);
      return sendResponse(500, {
        error: 'AI generation failed',
        message: aiError.message || 'Failed to generate SQL query. Please try again.'
      });
    }
    
    if (!aiResponse || !aiResponse.sql) {
      return sendResponse(500, {
        error: 'AI generation failed',
        message: 'Failed to generate SQL query. Please try again.'
      });
    }

    // Step 2: Validate SQL for safety
    const validationResult = validateSQL(aiResponse.sql);
    if (!validationResult.isValid) {
      return sendResponse(400, {
        error: 'Invalid SQL query',
        message: validationResult.error,
        sql: aiResponse.sql,
        explanation: aiResponse.explanation
      });
    }

    // Step 3: Execute query and get results (if database is configured)
    let queryResult = [];
    const hasDatabase = process.env.DB_NAME && process.env.DB_USER;
    
    if (hasDatabase) {
      try {
        queryResult = await executeQuery(aiResponse.sql);
      } catch (dbError) {
        // For database errors, return error response
        return sendResponse(500, {
          error: 'Database query failed',
          message: dbError.message,
          sql: aiResponse.sql,
          explanation: aiResponse.explanation,
          result: []
        });
      }
    }

    // Step 4: Return response with results
    const response = {
      sql: aiResponse.sql,
      explanation: aiResponse.explanation,
      result: queryResult
    };

    console.log('✅ Sending successful response');
    sendResponse(200, response);

  } catch (error) {
    console.error('❌ Query handler error:', error);
    console.error('Error stack:', error.stack);
    if (!responseSent) {
      sendResponse(500, {
        error: 'Internal server error',
        message: error.message || 'An unexpected error occurred'
      });
    }
  } finally {
    clearTimeout(timeout);
  }
};
