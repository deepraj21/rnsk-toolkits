// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const createShape = tool({
  description:
    'Adds a shape to a Miro board (rectangle, round_rectangle, circle, triangle, rhombus, star, arrow, callout, flowchart shapes, etc.) with optional text, fill color, position, size, and parent frame. Use for diagrams and flowcharts.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    content: z.string().optional().describe('Text displayed inside the shape'),
    shape: z
      .string()
      .optional()
      .describe(
        'Shape type, e.g. rectangle, round_rectangle, circle, triangle, rhombus, parallelogram, trapezoid, pentagon, hexagon, octagon, star, cloud, cross, right_arrow, left_right_arrow, wedge_round_rectangle_callout, flow_chart_decision, flow_chart_connector (default rectangle)',
      ),
    fillColor: z.string().optional().describe('Fill color name, e.g. light_yellow, yellow, red'),
    textAlign: z.enum(['left', 'center', 'right']).optional().describe('Horizontal text alignment'),
    x: z.number().optional().describe('X coordinate (board center is 0,0)'),
    y: z.number().optional().describe('Y coordinate (board center is 0,0)'),
    width: z.number().optional().describe('Shape width in pixels'),
    height: z.number().optional().describe('Shape height in pixels'),
    parentId: z.string().optional().describe('Frame ID to place the shape inside'),
  }),
  execute: async ({
    miroToken,
    boardId,
    content,
    shape,
    fillColor,
    textAlign,
    x,
    y,
    width,
    height,
    parentId,
  }) => {
    try {
      const body = prune({
        data: { content, shape },
        style: { fillColor, textAlign },
        position: { x, y },
        geometry: { width, height },
        parent: parentId ? { id: parentId } : undefined,
      });
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/shapes`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create shape', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating shape',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
