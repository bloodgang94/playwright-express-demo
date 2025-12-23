import express from "express";
const router = express.Router();
import { bearerAuth } from "../middleware/auth";

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ChatRequestDto:
 *       type: object
 *       required:
 *         - acceptedAt
 *         - role
 *         - status
 *         - userName
 *       properties:
 *         acceptedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-12-23T18:19:00.000Z"
 *         role:
 *           $ref: '#/components/schemas/Role'
 *         status:
 *           $ref: '#/components/schemas/Status'
 *         userName:
 *           type: string
 *           example: "test"
 *
 *     Role:
 *       type: string
 *       enum:
 *         - owner
 *         - admin
 *         - writer
 *         - reader
 *         - guest
 *       example: owner
 *
 *     Status:
 *       type: string
 *       enum:
 *         - Away
 *         - Busy
 *         - Ready
 *       example: Away
 */

/**
 * @swagger
 * /chats/requests/{inviteId}:
 *   post:
 *     summary: Получить запрос на вступление в чат
 *     security:
 *       - bearerAuth: []
 *     description: Возвращает информацию о запросе по inviteId
 *     tags:
 *       - Chats
 *     parameters:
 *       - name: inviteId
 *         in: path
 *         required: true
 *         description: Идентификатор приглашения
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Успешный ответ
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ChatRequestDto'
 *       404:
 *         description: Запрос не найден
 */
router.post("/chats/requests/:inviteId", bearerAuth, (req, res) => {
  const dto = {
    acceptedAt: "2025-12-23T18:19:00.000Z",
    role: Role,
    status: Status,
    userName: "test",
  };
  res.status(200).json(dto);
});

export enum Role {
  Owner = "owner",
  Admin = "admin",
  Writer = "writer",
  Reader = "reader",
  Guest = "guest",
}

export enum Status {
  Away = "Away",
  Busy = "Busy",
  Ready = "Ready",
}

export default router;
