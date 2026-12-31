// @ts-nocheck
import { attachTagToItem } from './attach-tag-to-item.js';
import { copyBoard } from './copy-board.js';
import { createBoard } from './create-board.js';
import { createCard } from './create-card.js';
import { createFrame } from './create-frame.js';
import { createImage } from './create-image.js';
import { createShape } from './create-shape.js';
import { createStickyNote } from './create-sticky-note.js';
import { createTag } from './create-tag.js';
import { createText } from './create-text.js';
import { deleteBoard } from './delete-board.js';
import { deleteBoardItem } from './delete-board-item.js';
import { getBoard } from './get-board.js';
import { getBoardItem } from './get-board-item.js';
import { getBoardItems } from './get-board-items.js';
import { getBoardMembers } from './get-board-members.js';
import { getBoardTags } from './get-board-tags.js';
import { getBoards } from './get-boards.js';
import { getCurrentUser } from './get-current-user.js';
import { removeBoardMember } from './remove-board-member.js';
import { removeTagFromItem } from './remove-tag-from-item.js';
import { shareBoard } from './share-board.js';
import { updateBoard } from './update-board.js';
import { updateBoardMember } from './update-board-member.js';
import { updateCard } from './update-card.js';
import { updateItemPosition } from './update-item-position.js';
import { updateStickyNote } from './update-sticky-note.js';

export {
  attachTagToItem,
  copyBoard,
  createBoard,
  createCard,
  createFrame,
  createImage,
  createShape,
  createStickyNote,
  createTag,
  createText,
  deleteBoard,
  deleteBoardItem,
  getBoard,
  getBoardItem,
  getBoardItems,
  getBoardMembers,
  getBoardTags,
  getBoards,
  getCurrentUser,
  removeBoardMember,
  removeTagFromItem,
  shareBoard,
  updateBoard,
  updateBoardMember,
  updateCard,
  updateItemPosition,
  updateStickyNote,
};

const auth = 'miroToken' as const;

export const miroTools = [
  {
    name: 'miroGetCurrentUser',
    description:
      'Returns the authenticated Miro user, their team, organization, and granted scopes (access token context). Use to verify the connection.',
    tool: getCurrentUser,
    requiredAuth: auth,
    scope: 'read' as const,
    keywords: ['whoami', 'profile', 'identity', 'me'],
  },
  {
    name: 'miroGetBoards',
    description:
      'Lists Miro boards visible to the connected user, with search, team/project/owner filters, sorting, and limit/offset pagination.',
    tool: getBoards,
    requiredAuth: auth,
    scope: 'read' as const,
    keywords: ['whiteboard', 'canvas', 'search', 'list'],
  },
  {
    name: 'miroCreateBoard',
    description:
      'Creates a new Miro board with an optional description and team/project (space) placement. Returns the new board ID for adding items.',
    tool: createBoard,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['whiteboard', 'new', 'brainstorm'],
  },
  {
    name: 'miroGetBoard',
    description:
      'Retrieves a single Miro board by ID: name, description, sharing policy, view link, and timestamps.',
    tool: getBoard,
    requiredAuth: auth,
    scope: 'read' as const,
    keywords: ['whiteboard', 'details', 'info'],
  },
  {
    name: 'miroUpdateBoard',
    description:
      'Updates a Miro board: rename, change description, move to another team or project (space), or adjust sharing policy.',
    tool: updateBoard,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['rename', 'edit', 'move'],
  },
  {
    name: 'miroCopyBoard',
    description:
      'Copies an existing Miro board into a new board, optionally renaming it and overriding description, placement, or policy. Use to duplicate a template.',
    tool: copyBoard,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['duplicate', 'clone', 'template'],
  },
  {
    name: 'miroDeleteBoard',
    description:
      'Deletes a Miro board. On paid plans it moves to Trash and can be restored from the Miro UI within 90 days.',
    tool: deleteBoard,
    requiredAuth: auth,
    scope: 'delete' as const,
    keywords: ['remove', 'trash', 'erase'],
  },
  {
    name: 'miroGetBoardItems',
    description:
      'Lists items on a Miro board (sticky notes, cards, texts, shapes, images, frames, embeds, documents), filterable by type and cursor-paginated.',
    tool: getBoardItems,
    requiredAuth: auth,
    scope: 'read' as const,
    keywords: ['widgets', 'elements', 'content'],
  },
  {
    name: 'miroGetBoardItem',
    description:
      'Retrieves one item on a Miro board by ID with its data, style, position, geometry, parent frame, and links.',
    tool: getBoardItem,
    requiredAuth: auth,
    scope: 'read' as const,
    keywords: ['widget', 'element', 'details'],
  },
  {
    name: 'miroDeleteBoardItem',
    description:
      'Deletes an item (sticky note, card, text, shape, image, frame, etc.) from a Miro board. Irreversible.',
    tool: deleteBoardItem,
    requiredAuth: auth,
    scope: 'delete' as const,
    keywords: ['remove', 'widget', 'element'],
  },
  {
    name: 'miroUpdateItemPosition',
    description:
      'Moves an item on a Miro board to new x/y coordinates (board center is 0,0) or re-parents it into a different frame.',
    tool: updateItemPosition,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['move', 'reposition', 'layout', 'arrange'],
  },
  {
    name: 'miroCreateStickyNote',
    description:
      'Adds a sticky note to a Miro board with text, color, square/rectangle shape, position, size, and optional parent frame.',
    tool: createStickyNote,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['sticker', 'post-it', 'brainstorm', 'note'],
  },
  {
    name: 'miroUpdateStickyNote',
    description:
      'Updates a sticky note on a Miro board: text, shape, fill color, position, size, or parent frame.',
    tool: updateStickyNote,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['sticker', 'post-it', 'edit', 'recolor'],
  },
  {
    name: 'miroCreateCard',
    description:
      'Adds a card item to a Miro board with title, description, due date, assignee, position, size, and parent frame. Use cards for tasks.',
    tool: createCard,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['task', 'todo', 'ticket', 'due'],
  },
  {
    name: 'miroUpdateCard',
    description:
      'Updates a card item on a Miro board: title, description, due date, assignee, position, size, or parent frame.',
    tool: updateCard,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['task', 'todo', 'ticket', 'due'],
  },
  {
    name: 'miroCreateText',
    description:
      'Adds a free-standing text item (label or paragraph) to a Miro board with optional position, width, and parent frame.',
    tool: createText,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['label', 'heading', 'paragraph', 'annotation'],
  },
  {
    name: 'miroCreateShape',
    description:
      'Adds a shape to a Miro board (rectangle, circle, arrow, callout, flowchart shape, etc.) with optional text, color, position, and size. Use for diagrams.',
    tool: createShape,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['diagram', 'flowchart', 'arrow', 'box'],
  },
  {
    name: 'miroCreateImage',
    description:
      'Adds an image to a Miro board from a public image URL, with optional title, position, size, and parent frame.',
    tool: createImage,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['picture', 'photo', 'upload', 'url'],
  },
  {
    name: 'miroCreateFrame',
    description:
      'Adds a titled frame to a Miro board — a section or page area that groups the content placed inside it.',
    tool: createFrame,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['section', 'container', 'group', 'page'],
  },
  {
    name: 'miroGetBoardMembers',
    description:
      'Lists the members of a Miro board with their roles (viewer, commenter, editor, coowner, owner) and emails.',
    tool: getBoardMembers,
    requiredAuth: auth,
    scope: 'read' as const,
    keywords: ['collaborators', 'people', 'access', 'share'],
  },
  {
    name: 'miroShareBoard',
    description:
      'Invites people to a Miro board by email with a role (viewer, commenter, editor, coowner, owner) and an optional message. Up to 20 emails.',
    tool: shareBoard,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['invite', 'collaborators', 'email', 'permission'],
  },
  {
    name: 'miroUpdateBoardMember',
    description:
      "Changes a member's role on a Miro board (viewer, commenter, editor, coowner, owner).",
    tool: updateBoardMember,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['permission', 'role', 'access', 'promote'],
  },
  {
    name: 'miroRemoveBoardMember',
    description: 'Removes a member from a Miro board, revoking their access to it.',
    tool: removeBoardMember,
    requiredAuth: auth,
    scope: 'delete' as const,
    keywords: ['kick', 'revoke', 'unshare', 'access'],
  },
  {
    name: 'miroGetBoardTags',
    description:
      'Lists all tags defined on a Miro board with their titles and fill colors. Use the tag IDs to tag cards and sticky notes.',
    tool: getBoardTags,
    requiredAuth: auth,
    scope: 'read' as const,
    keywords: ['labels', 'categories'],
  },
  {
    name: 'miroCreateTag',
    description:
      'Creates a tag on a Miro board with a unique title and fill color, ready to attach to cards and sticky notes.',
    tool: createTag,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['label', 'categorize', 'color'],
  },
  {
    name: 'miroAttachTagToItem',
    description:
      'Attaches an existing tag to a card or sticky note on a Miro board (up to 8 tags per item).',
    tool: attachTagToItem,
    requiredAuth: auth,
    scope: 'write' as const,
    keywords: ['label', 'categorize', 'mark'],
  },
  {
    name: 'miroRemoveTagFromItem',
    description:
      'Removes a tag from a card or sticky note on a Miro board; the tag stays on the board for other items.',
    tool: removeTagFromItem,
    requiredAuth: auth,
    scope: 'delete' as const,
    keywords: ['label', 'detach', 'uncategorize'],
  },
];
